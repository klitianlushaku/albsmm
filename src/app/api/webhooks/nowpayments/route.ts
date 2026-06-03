import { NextResponse } from "next/server";
import { isAdminConfigured } from "@/lib/firebase-admin";
import { updateOrderFromIpn } from "@/lib/orders-admin";
import {
  isNowPaymentsFailedStatus,
  isNowPaymentsPaidStatus,
  verifyNowPaymentsSignature,
  type NowPaymentsIpnPayload,
} from "@/lib/nowpayments";

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    console.error("[nowpayments webhook] Firebase Admin not configured");
    return NextResponse.json({ error: "Server not ready" }, { status: 503 });
  }

  const rawBody = await request.text();
  let payload: NowPaymentsIpnPayload;

  try {
    payload = JSON.parse(rawBody) as NowPaymentsIpnPayload;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const signature = request.headers.get("x-nowpayments-sig");
  const ipnSecret = process.env.NOWPAYMENTS_IPN_SECRET;

  if (ipnSecret) {
    const valid = verifyNowPaymentsSignature(
      payload as Record<string, unknown>,
      signature
    );
    if (!valid) {
      console.warn("[nowpayments webhook] Invalid signature");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  } else {
    console.warn(
      "[nowpayments webhook] NOWPAYMENTS_IPN_SECRET not set — skipping signature check"
    );
  }

  const orderId = payload.order_id?.trim();
  if (!orderId) {
    return NextResponse.json({ error: "Missing order_id" }, { status: 400 });
  }

  const paymentStatus = String(payload.payment_status ?? "unknown");
  const paymentId = payload.payment_id
    ? String(payload.payment_id)
    : undefined;

  try {
    if (isNowPaymentsPaidStatus(paymentStatus)) {
      await updateOrderFromIpn(orderId, {
        paymentStatus,
        paymentId,
        markPaid: true,
      });
    } else if (isNowPaymentsFailedStatus(paymentStatus)) {
      await updateOrderFromIpn(orderId, {
        paymentStatus,
        paymentId,
        markPaid: false,
        markCancelled: paymentStatus.toLowerCase() === "expired",
      });
    } else {
      await updateOrderFromIpn(orderId, {
        paymentStatus,
        paymentId,
        markPaid: false,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[nowpayments webhook]", err);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
