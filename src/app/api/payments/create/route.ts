import { NextResponse } from "next/server";
import { getAdminAuth, isAdminConfigured } from "@/lib/firebase-admin";
import {
  attachNowPaymentsInvoice,
  getOrderAdmin,
} from "@/lib/orders-admin";
import {
  createNowPaymentsInvoice,
  getAppBaseUrl,
  isNowPaymentsConfigured,
} from "@/lib/nowpayments";

export async function POST(request: Request) {
  if (!isNowPaymentsConfigured()) {
    return NextResponse.json(
      { error: "NOWPayments nuk është konfiguruar." },
      { status: 503 }
    );
  }

  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          "Firebase Admin mungon. Shto FIREBASE_SERVICE_ACCOUNT_JSON në .env.local / Vercel.",
      },
      { status: 503 }
    );
  }

  const authHeader = request.headers.get("Authorization");
  const idToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!idToken) {
    return NextResponse.json({ error: "Nuk je i autentifikuar." }, { status: 401 });
  }

  let uid: string;
  try {
    const auth = getAdminAuth();
    if (!auth) throw new Error("Auth");
    const decoded = await auth.verifyIdToken(idToken);
    uid = decoded.uid;
  } catch {
    return NextResponse.json({ error: "Token i pavlefshëm." }, { status: 401 });
  }

  let body: { orderId?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON i pavlefshëm." }, { status: 400 });
  }

  const orderId = body.orderId?.trim();
  if (!orderId) {
    return NextResponse.json({ error: "orderId mungon." }, { status: 400 });
  }

  const order = await getOrderAdmin(orderId);
  if (!order) {
    return NextResponse.json({ error: "Porosia nuk u gjet." }, { status: 404 });
  }

  if (order.userId !== uid) {
    return NextResponse.json({ error: "Nuk ke akses." }, { status: 403 });
  }

  if (order.status !== "pending_payment") {
    if (order.paymentUrl) {
      return NextResponse.json({
        invoiceUrl: order.paymentUrl,
        invoiceId: order.nowpaymentsInvoiceId,
        alreadyCreated: true,
      });
    }
    return NextResponse.json(
      { error: "Porosia nuk është në pritje të pagesës." },
      { status: 400 }
    );
  }

  if (order.paymentUrl && order.nowpaymentsInvoiceId) {
    return NextResponse.json({
      invoiceUrl: order.paymentUrl,
      invoiceId: order.nowpaymentsInvoiceId,
      alreadyCreated: true,
    });
  }

  const baseUrl = getAppBaseUrl();

  try {
    const invoice = await createNowPaymentsInvoice({
      orderId,
      amountEur: order.totalPrice,
      description: order.serviceName,
      successUrl: `${baseUrl}/payment/success?order=${orderId}`,
      cancelUrl: `${baseUrl}/orders`,
    });

    await attachNowPaymentsInvoice(orderId, {
      invoiceId: String(invoice.id),
      paymentUrl: invoice.invoice_url,
    });

    return NextResponse.json({
      invoiceUrl: invoice.invoice_url,
      invoiceId: invoice.id,
    });
  } catch (err) {
    console.error("[payments/create]", err);
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Gabim gjatë krijimit të pagesës crypto.",
      },
      { status: 502 }
    );
  }
}
