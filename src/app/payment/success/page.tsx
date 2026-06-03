"use client";



import { Suspense, useCallback, useEffect, useState } from "react";

import { useSearchParams } from "next/navigation";

import Link from "next/link";

import { useAuth } from "@/context/AuthContext";

import { getOrder } from "@/lib/orders";

import { Loader2, CheckCircle, Clock, Package, RefreshCw } from "lucide-react";



function PaymentSuccessContent() {

  const searchParams = useSearchParams();

  const orderId = searchParams.get("order");

  const { user, loading: authLoading } = useAuth();

  const [status, setStatus] = useState<string | null>(null);

  const [cryptoStatus, setCryptoStatus] = useState<string | null>(null);

  const [polling, setPolling] = useState(false);



  const refreshStatus = useCallback(async () => {
    if (!orderId || !user) return;
    setPolling(true);
    try {
      const idToken = await user.getIdToken();
      const res = await fetch(
        `/api/orders/status?orderId=${encodeURIComponent(orderId)}`,
        { headers: { Authorization: `Bearer ${idToken}` } }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          status: string;
          cryptoPaymentStatus: string | null;
        };
        setStatus(data.status);
        setCryptoStatus(data.cryptoPaymentStatus);
        return;
      }

      const order = await getOrder(orderId);
      if (order) {
        setStatus(order.status);
        setCryptoStatus(order.cryptoPaymentStatus ?? null);
      }
    } catch {
      const order = await getOrder(orderId);
      if (order) {
        setStatus(order.status);
        setCryptoStatus(order.cryptoPaymentStatus ?? null);
      }
    } finally {
      setPolling(false);
    }
  }, [orderId, user]);



  useEffect(() => {

    if (orderId && user && !authLoading) {

      void refreshStatus();

    }

  }, [orderId, user, authLoading, refreshStatus]);



  useEffect(() => {

    if (!orderId || !user || status === "paid" || status === "cancelled") {

      return;

    }



    const interval = window.setInterval(() => {

      void refreshStatus();

    }, 4000);



    return () => window.clearInterval(interval);

  }, [orderId, user, status, refreshStatus]);



  const isPaid =

    status === "paid" ||

    status === "processing" ||

    status === "completed";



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

        {isPaid ? (

          <CheckCircle className="mx-auto h-16 w-16 text-emerald-600" />

        ) : (

          <Clock className="mx-auto h-16 w-16 text-amber-500" />

        )}



        <h1 className="mt-4 text-2xl font-bold text-[#0a0f1a]">

          {isPaid ? "Pagesa u konfirmua" : "Duke pritur pagesën crypto"}

        </h1>

        <p className="mt-2 text-[#5c6578]">

          Porosia: <span className="font-mono text-[#0a0f1a]">{orderId}</span>

        </p>



        {authLoading ? (

          <Loader2 className="mx-auto mt-8 h-8 w-8 animate-spin text-[#0a0f1a]" />

        ) : !user ? (

          <p className="mt-6 text-[#5c6578]">

            Hyr me Google për të parë statusin e porosisë.

          </p>

        ) : isPaid ? (

          <div className="mt-8">

            <p className="text-emerald-700">

              NOWPayments konfirmoi pagesën. Do ta plotësojmë së shpejti!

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

          <div className="mt-8 space-y-4">

            <p className="text-sm text-[#5c6578]">

              Dërgo crypto te adresa që NOWPayments të dha. Kur blockchain

              konfirmon, porosia shënohet automatikisht si{" "}

              <strong className="text-[#0a0f1a]">e paguar</strong>.

            </p>

            {cryptoStatus && (

              <p className="inline-block rounded-full bg-[#f4f6f9] px-3 py-1 text-xs font-medium text-[#5c6578]">

                Statusi NOWPayments: {cryptoStatus}

              </p>

            )}

            <button

              type="button"

              onClick={() => void refreshStatus()}

              disabled={polling}

              className="inline-flex items-center gap-2 rounded-full border border-[#e8ecf1] px-5 py-2.5 text-sm font-medium text-[#0a0f1a] hover:bg-[#f4f6f9] disabled:opacity-50"

            >

              <RefreshCw

                className={`h-4 w-4 ${polling ? "animate-spin" : ""}`}

              />

              Kontrollo statusin

            </button>

            <Link

              href="/orders"

              className="block text-sm font-medium text-[#5c6578] hover:text-[#0a0f1a]"

            >

              Shko te porositë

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


