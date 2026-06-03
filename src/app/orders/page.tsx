"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getUserOrders, type Order } from "@/lib/orders";
import { formatQuantity } from "@/lib/services-packages";
import { OrderStatusBadge } from "@/components/OrderStatusBadge";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { getPlatform } from "@/lib/platforms";
import { Loader2, Package } from "lucide-react";

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    setLoadError("");
    getUserOrders(user.uid)
      .then(setOrders)
      .catch((err: unknown) => {
        const msg =
          err instanceof Error ? err.message : String(err);
        if (msg.includes("index") || msg.includes("INDEX")) {
          setLoadError(
            "Mungon indeksi Firestore për porositë. Hap Firebase Console → Firestore → Indexes dhe krijo indeksin (ose kliko linkun e gabimit në konsolën e shfletuesit)."
          );
        } else if (
          msg.includes("permission") ||
          msg.includes("PERMISSION")
        ) {
          setLoadError(
            "Nuk ke leje të lexosh porositë. Publiko firestore.rules në Firebase (me email-in tënd si admin) dhe hy përsëri me Google."
          );
        } else {
          setLoadError(
            `Nuk u ngarkuan porositë: ${msg.slice(0, 120)}`
          );
        }
      })
      .finally(() => setLoading(false));
  }, [user]);

  if (authLoading) {
    return (
      <div className="flex justify-center bg-[#f4f6f9] py-20">
        <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-lg bg-[#f4f6f9] px-4 py-20 text-center min-h-[50vh]">
        <Package className="mx-auto h-12 w-12 text-[#5c6578]" />
        <h1 className="mt-4 text-2xl font-bold text-[#0a0f1a]">Porositë e mia</h1>
        <p className="mt-2 text-[#5c6578]">Hyr për të parë porositë.</p>
        <Link
          href="/auth?mode=signin&returnUrl=/orders"
          className="mt-6 inline-block rounded-full bg-[#0a0f1a] px-8 py-3 font-medium text-white hover:bg-[#1a2234]"
        >
          Hyr
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f6f9] min-h-[60vh]">
      <div className="border-b border-[#e8ecf1] bg-white">
        <div className="mx-auto max-w-4xl px-4 py-10 lg:px-6">
          <SectionLabel>Paneli</SectionLabel>
          <h1 className="text-3xl font-bold text-[#0a0f1a]">Porositë e mia</h1>
          <p className="mt-1 text-[#5c6578]">
            Gjurmo statusin e porosive pas pagesës.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10 lg:px-6">
        {loadError ? (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-800">
            {loadError}
          </div>
        ) : loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#e8ecf1] bg-white p-12 text-center">
            <p className="text-[#5c6578]">Nuk ke porosi ende.</p>
            <Link
              href="/#platformat"
              className="mt-4 inline-block rounded-full bg-[#0a0f1a] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1a2234]"
            >
              Zgjidh një shërbim
            </Link>
          </div>
        ) : (
          <ul className="space-y-4">
            {orders.map((order) => {
              const platform = getPlatform(order.platform);
              return (
                <li
                  key={order.id}
                  className="rounded-2xl border border-[#e8ecf1] bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-semibold text-[#0a0f1a]">{order.serviceName}</p>
                      <p className="text-sm text-[#5c6578]">
                        {platform?.name ?? order.platform} ·{" "}
                        {order.createdAt?.toLocaleDateString("sq-AL") ?? "—"}
                      </p>
                    </div>
                    <OrderStatusBadge status={order.status} />
                  </div>
                  <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-[#5c6578]">Linku</dt>
                      <dd className="truncate text-[#0a0f1a]">{order.targetLink}</dd>
                    </div>
                    <div>
                      <dt className="text-[#5c6578]">Sasia</dt>
                      <dd className="text-[#0a0f1a]">
                        {formatQuantity(order.quantity)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5c6578]">Totali</dt>
                      <dd className="font-semibold text-[#0a0f1a]">
                        €{order.totalPrice.toFixed(2)}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#5c6578]">ID porosie</dt>
                      <dd className="font-mono text-xs text-[#5c6578]">{order.id}</dd>
                    </div>
                  </dl>
                  {order.status === "pending_payment" && order.paymentUrl && (
                    <a
                      href={order.paymentUrl}
                      className="mt-4 inline-flex rounded-full bg-[#0a0f1a] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1a2234]"
                    >
                      Vazhdo pagesën crypto
                    </a>
                  )}
                  {order.adminNote && (
                    <p className="mt-3 rounded-xl bg-[#f4f6f9] px-3 py-2 text-sm text-[#5c6578]">
                      <span className="font-medium text-[#0a0f1a]">Shënim: </span>
                      {order.adminNote}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
