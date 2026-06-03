import { FieldValue, Timestamp } from "firebase-admin/firestore";
import { getAdminDb } from "./firebase-admin";
import type { Order, OrderStatus } from "./orders";

function mapOrderAdmin(
  id: string,
  data: FirebaseFirestore.DocumentData
): Order {
  const ts = (v: unknown) => {
    if (v instanceof Timestamp) return v.toDate();
    if (v instanceof Date) return v;
    return v ? new Date(String(v)) : null;
  };

  return {
    id,
    userId: data.userId as string,
    userEmail: data.userEmail as string,
    platform: data.platform as string,
    serviceId: data.serviceId as string,
    serviceName: data.serviceName as string,
    targetLink: data.targetLink as string,
    quantity: data.quantity as number,
    totalPrice: data.totalPrice as number,
    status: data.status as OrderStatus,
    adminNote: data.adminNote as string | undefined,
    nowpaymentsInvoiceId: data.nowpaymentsInvoiceId as string | undefined,
    nowpaymentsPaymentId: data.nowpaymentsPaymentId as
      | string
      | undefined,
    paymentUrl: data.paymentUrl as string | undefined,
    cryptoPaymentStatus: data.cryptoPaymentStatus as string | undefined,
    createdAt: ts(data.createdAt),
    updatedAt: ts(data.updatedAt),
  };
}

export async function getOrderAdmin(orderId: string): Promise<Order | null> {
  const db = getAdminDb();
  if (!db) return null;
  const snap = await db.collection("orders").doc(orderId).get();
  if (!snap.exists) return null;
  return mapOrderAdmin(snap.id, snap.data()!);
}

export async function attachNowPaymentsInvoice(
  orderId: string,
  data: {
    invoiceId: string;
    paymentUrl: string;
  }
): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new Error("Firebase Admin nuk është konfiguruar");

  await db.collection("orders").doc(orderId).update({
    nowpaymentsInvoiceId: data.invoiceId,
    paymentUrl: data.paymentUrl,
    cryptoPaymentStatus: "waiting",
    updatedAt: FieldValue.serverTimestamp(),
  });
}

export async function updateOrderFromIpn(
  orderId: string,
  payload: {
    paymentStatus: string;
    paymentId?: string;
    markPaid: boolean;
    markCancelled?: boolean;
  }
): Promise<void> {
  const db = getAdminDb();
  if (!db) throw new Error("Firebase Admin nuk është konfiguruar");

  const update: Record<string, unknown> = {
    cryptoPaymentStatus: payload.paymentStatus,
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (payload.paymentId) {
    update.nowpaymentsPaymentId = String(payload.paymentId);
  }

  if (payload.markPaid) {
    update.status = "paid";
  } else if (payload.markCancelled) {
    update.status = "cancelled";
  }

  await db.collection("orders").doc(orderId).update(update);
}
