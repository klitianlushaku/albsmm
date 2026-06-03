import {
  collection,
  addDoc,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "./firebase";

export type OrderStatus =
  | "pending_payment"
  | "paid"
  | "processing"
  | "completed"
  | "cancelled";

export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  platform: string;
  serviceId: string;
  serviceName: string;
  targetLink: string;
  quantity: number;
  totalPrice: number;
  status: OrderStatus;
  adminNote?: string;
  nowpaymentsInvoiceId?: string;
  nowpaymentsPaymentId?: string;
  paymentUrl?: string;
  cryptoPaymentStatus?: string;
  createdAt: Date | null;
  updatedAt: Date | null;
}

export interface CreateOrderInput {
  userId: string;
  userEmail: string;
  platform: string;
  serviceId: string;
  serviceName: string;
  targetLink: string;
  quantity: number;
  totalPrice: number;
}

function mapOrder(id: string, data: Record<string, unknown>): Order {
  const ts = (v: unknown) =>
    v instanceof Timestamp ? v.toDate() : v ? new Date(v as string) : null;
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
    nowpaymentsPaymentId: data.nowpaymentsPaymentId as string | undefined,
    paymentUrl: data.paymentUrl as string | undefined,
    cryptoPaymentStatus: data.cryptoPaymentStatus as string | undefined,
    createdAt: ts(data.createdAt),
    updatedAt: ts(data.updatedAt),
  };
}

export async function createOrder(input: CreateOrderInput): Promise<string> {
  if (!db) throw new Error("Firebase nuk është konfiguruar");
  const ref = await addDoc(collection(db, "orders"), {
    ...input,
    status: "pending_payment",
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getOrder(orderId: string): Promise<Order | null> {
  if (!db) return null;
  const snap = await getDoc(doc(db, "orders", orderId));
  if (!snap.exists()) return null;
  return mapOrder(snap.id, snap.data() as Record<string, unknown>);
}

export async function getUserOrders(userId: string): Promise<Order[]> {
  if (!db) return [];
  const q = query(
    collection(db, "orders"),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) =>
    mapOrder(d.id, d.data() as Record<string, unknown>)
  );
}

export async function getAllOrdersForAdmin(): Promise<Order[]> {
  if (!db) return [];
  const q = query(collection(db, "orders"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) =>
    mapOrder(d.id, d.data() as Record<string, unknown>)
  );
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
  adminNote?: string
): Promise<void> {
  if (!db) throw new Error("Firebase nuk është konfiguruar");
  const payload: Record<string, unknown> = {
    status,
    updatedAt: serverTimestamp(),
  };
  if (adminNote !== undefined) payload.adminNote = adminNote;
  await updateDoc(doc(db, "orders", orderId), payload);
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending_payment: "Në pritje të pagesës",
  paid: "E paguar",
  processing: "Në proces",
  completed: "Përfunduar",
  cancelled: "Anuluar",
};
