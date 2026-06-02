"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getOrder, updateOrderStatus } from "@/lib/orders";
import { Loader2, CheckCircle, Package } from "lucide-react";

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("order");
  const { user, loading: authLoading } = useAuth();
  const [confirmed, setConfirmed] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");

  const handleConfirmPayment = async () => {
    if (!orderId || !user) return;
    setConfirming(true);
    setError("");
    try {
      const order = await getOrder(orderId);
      if (!order) {
        setError("Porosia nuk u gjet.");
        return;
      }
      if (order.userId !== user.uid) {
        setError("Kjo porosi nuk i përket llogarisë tënde.");
        return;
      }
      if (order.status === "pending_payment") {
        await updateOrderStatus(orderId, "paid");
      }
      setConfirmed(true);
    } catch {
      setError("Gabim gjatë konfirmimit. Provo përsëri ose kontakto mbështetjen.");
    } finally {
      setConfirming(false);
    }
  };

  useEffect(() => {
    if (orderId && user && !authLoading) {
      getOrder(orderId).then((order) => {
        if (order && order.userId === user.uid && order.status !== "pending_payment") {
          setConfirmed(true);
        }
      });
    }
  }, [orderId, user, authLoading]);

  if (!orderId) {
    return (
      <div className="mx-auto max-w-lg bg-[#f4f6f9] px-4 py-20 text-center">
        <p className="text-[#5c6578]">ID e porosisë mungon.</p>
        <Link href="/orders" className="mt-4 font-medium text-[#0a0f1a] hover:underline">
          Shiko porositë
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg bg-[#f4f6f9] px-4 py-20 text-center min-h-[50vh]">
      <div className="mx-auto rounded-2xl border border-[#e8ecf1] bg-white p-10 shadow-sm">
        <CheckCircle className="mx-auto h-16 w-16 text-emerald-600" />
        <h1 className="mt-4 text-2xl font-bold text-[#0a0f1a]">Pagesa</h1>
        <p className="mt-2 text-[#5c6578]">
          Porosia: <span className="font-mono text-[#0a0f1a]">{orderId}</span>
        </p>

        {authLoading ? (
          <Loader2 className="mx-auto mt-8 h-8 w-8 animate-spin text-[#0a0f1a]" />
        ) : !user ? (
          <p className="mt-6 text-[#5c6578]">
            Hyr me Google për të konfirmuar pagesën.
          </p>
        ) : confirmed ? (
          <div className="mt-8">
            <p className="text-emerald-700">
              Porosia u regjistrua si e paguar. Do ta plotësojmë së shpejti!
            </p>
            <Link
              href="/orders"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0a0f1a] px-8 py-3 font-medium text-white hover:bg-[#1a2234]"
            >
              <Package className="h-5 w-5" />
              Shiko porositë
            </Link>
          </div>
        ) : (
          <div className="mt-8">
            <p className="text-sm text-[#5c6578]">
              Nëse ke përfunduar pagesën, kliko më poshtë (derisa të lidhim
              pagesën automatike).
            </p>
            {error && (
              <p className="mt-3 text-sm text-red-600">{error}</p>
            )}
            <button
              type="button"
              onClick={handleConfirmPayment}
              disabled={confirming}
              className="mt-4 rounded-full bg-[#0a0f1a] px-8 py-3 font-medium text-white hover:bg-[#1a2234] disabled:opacity-50"
            >
              {confirming ? "Duke konfirmuar..." : "Kam paguar — konfirmo"}
            </button>
            <Link
              href="/orders"
              className="mt-4 block text-sm font-medium text-[#5c6578] hover:text-[#0a0f1a]"
            >
              Shko te porositë pa konfirmuar
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center bg-[#f4f6f9] py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
        </div>
      }
    >
      <PaymentSuccessContent />
    </Suspense>
  );
}
