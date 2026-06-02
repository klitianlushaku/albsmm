"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import {
  getAllOrdersForAdmin,
  updateOrderStatus,
  type Order,
  type OrderStatus,
} from "@/lib/orders";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { formatQuantity } from "@/lib/services-packages";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Loader2, Shield, RefreshCw } from "lucide-react";

const ADMIN_ACTIONS: { status: OrderStatus; label: string }[] = [
  { status: "paid", label: "Shëno si e paguar" },
  { status: "processing", label: "Në proces" },
  { status: "completed", label: "Përfunduar" },
  { status: "cancelled", label: "Anulo" },
];

export default function AdminPage() {
  const { user, loading: authLoading, isAdmin, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [updating, setUpdating] = useState<string | null>(null);

  const loadOrders = () => {
    setLoading(true);
    setLoadError("");
    getAllOrdersForAdmin()
      .then(setOrders)
      .catch(() =>
        setLoadError(
          "Nuk u ngarkuan porositë. Kontrollo rregullat Firestore dhe që je i kyçur si admin."
        )
      )
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (authLoading) return;
    if (!user) return;
    if (!isAdmin) {
      router.replace("/");
      return;
    }
    loadOrders();
  }, [user, isAdmin, authLoading, router]);

  const handleUpdate = async (orderId: string, status: OrderStatus) => {
    setUpdating(orderId);
    try {
      await updateOrderStatus(orderId, status, notes[orderId]);
      loadOrders();
    } finally {
      setUpdating(null);
    }
  };

  if (authLoading) {
    return (
      <div className="flex justify-center bg-[#f4f6f9] py-20">
        <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg bg-[#f4f6f9] px-4 py-20 text-center">
        <Shield className="mx-auto h-12 w-12 text-[#0a0f1a]" />
        <h1 className="mt-4 text-2xl font-bold text-[#0a0f1a]">Paneli Admin</h1>
        <p className="mt-2 text-[#5c6578]">Hyr me llogarinë e adminit.</p>
        <button
          type="button"
          onClick={() => signInWithGoogle()}
          className="mt-6 rounded-full bg-[#0a0f1a] px-8 py-3 text-white"
        >
          Hyr me Google
        </button>
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  const pending = orders.filter(
    (o) => o.status === "paid" || o.status === "processing"
  );

  return (
    <div className="bg-[#f4f6f9] min-h-[60vh]">
      <div className="border-b border-[#e8ecf1] bg-white">
        <div className="mx-auto max-w-5xl px-4 py-10 lg:px-6">
          <SectionLabel>Admin</SectionLabel>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="flex items-center gap-2 text-3xl font-bold text-[#0a0f1a]">
                <Shield className="h-8 w-8" />
                Paneli Admin
              </h1>
          <p className="mt-1 text-[#5c6578]">
            Plotëso porositë (ndjekës, pëlqime, etj.) nga këtu.{" "}
            <a href="/profile" className="underline hover:text-[#0a0f1a]">
              Profili
            </a>
          </p>
            </div>
            <button
              type="button"
              onClick={loadOrders}
              className="flex items-center gap-2 rounded-full border border-[#e8ecf1] bg-white px-4 py-2 text-sm font-medium hover:bg-[#f4f6f9]"
            >
              <RefreshCw className="h-4 w-4" />
              Rifresko
            </button>
          </div>
          <p className="mt-4 inline-block rounded-full bg-[#c8f031]/40 px-3 py-1 text-sm font-medium text-[#0a0f1a]">
            Në pritje: {pending.length} porosi
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 lg:px-6">
        {loadError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-800">
            {loadError}
          </div>
        ) : loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
          </div>
        ) : orders.length === 0 ? (
          <p className="text-[#5c6578]">Nuk ka porosi.</p>
        ) : (
          <ul className="space-y-6">
            {orders.map((order) => (
              <li
                key={order.id}
                className="rounded-2xl border border-[#e8ecf1] bg-white p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#0a0f1a]">{order.serviceName}</p>
                    <p className="text-sm text-[#5c6578]">{order.userEmail}</p>
                  </div>
                  <OrderStatusBadge status={order.status} />
                </div>

                <div className="mt-4 space-y-2 text-sm">
                  <p>
                    <span className="text-[#5c6578]">Link: </span>
                    <a
                      href={order.targetLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all font-medium text-[#0a0f1a] hover:underline"
                    >
                      {order.targetLink}
                    </a>
                  </p>
                  <p>
                    <span className="text-[#5c6578]">Sasia: </span>
                    <span className="text-[#0a0f1a]">
                      {formatQuantity(order.quantity)}
                    </span>
                    <span className="mx-2 text-[#e8ecf1]">|</span>
                    <span className="text-[#5c6578]">Total: </span>
                    <span className="font-semibold text-[#0a0f1a]">
                      €{order.totalPrice.toFixed(2)}
                    </span>
                  </p>
                  <p className="font-mono text-xs text-[#5c6578]">ID: {order.id}</p>
                </div>

                <div className="mt-4">
                  <label className="text-xs font-medium text-[#5c6578]">
                    Shënim për klientin
                  </label>
                  <input
                    type="text"
                    placeholder="p.sh. Dorëzuar 5000 ndjekës"
                    value={notes[order.id] ?? order.adminNote ?? ""}
                    onChange={(e) =>
                      setNotes((n) => ({ ...n, [order.id]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-[#e8ecf1] bg-[#f4f6f9] px-3 py-2 text-sm text-[#0a0f1a]"
                  />
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {ADMIN_ACTIONS.map(({ status, label }) => (
                    <button
                      key={status}
                      type="button"
                      disabled={updating === order.id || order.status === status}
                      onClick={() => handleUpdate(order.id, status)}
                      className="rounded-full border border-[#e8ecf1] bg-white px-3 py-1.5 text-xs font-medium text-[#0a0f1a] hover:bg-[#f4f6f9] disabled:opacity-40"
                    >
                      {updating === order.id ? "..." : label}
                    </button>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
