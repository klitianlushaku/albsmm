import { NextResponse } from "next/server";
import { getAdminAuth } from "@/lib/firebase-admin";
import { getOrderAdmin } from "@/lib/orders-admin";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get("orderId")?.trim();

  if (!orderId) {
    return NextResponse.json({ error: "orderId mungon." }, { status: 400 });
  }

  const authHeader = request.headers.get("Authorization");
  const idToken = authHeader?.startsWith("Bearer ")
    ? authHeader.slice(7)
    : null;

  if (!idToken) {
    return NextResponse.json({ error: "Nuk je i autentifikuar." }, { status: 401 });
  }

  try {
    const auth = getAdminAuth();
    if (!auth) throw new Error("Auth");
    const decoded = await auth.verifyIdToken(idToken);
    const order = await getOrderAdmin(orderId);

    if (!order) {
      return NextResponse.json({ error: "Porosia nuk u gjet." }, { status: 404 });
    }

    if (order.userId !== decoded.uid) {
      return NextResponse.json({ error: "Nuk ke akses." }, { status: 403 });
    }

    return NextResponse.json({
      status: order.status,
      cryptoPaymentStatus: order.cryptoPaymentStatus ?? null,
      paymentUrl: order.paymentUrl ?? null,
    });
  } catch {
    return NextResponse.json({ error: "Token i pavlefshëm." }, { status: 401 });
  }
}
