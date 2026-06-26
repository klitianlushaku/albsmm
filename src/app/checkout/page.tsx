"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getPackageById, formatQuantity } from "@/lib/services-packages";
import { createOrder } from "@/lib/orders";
import { getPlatform } from "@/lib/platforms";
import { PlatformIcon } from "@/components/PlatformIcon";
import { ArrowLeft, Bitcoin, Loader2, MessageCircle } from "lucide-react";
import {
  buildInstagramOrderMessage,
  getInstagramOrderUsername,
  openInstagramOrder,
} from "@/lib/instagram-order";

function CheckoutForm() {
  const searchParams = useSearchParams();
  const packageId = searchParams.get("package");
  const { user, loading: authLoading, firebaseReady } = useAuth();

  const pkg = packageId ? getPackageById(packageId) : undefined;
  const platform = pkg ? getPlatform(pkg.platform) : undefined;

  const [targetLink, setTargetLink] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [instagramOpening, setInstagramOpening] = useState(false);
  const [error, setError] = useState("");

  if (!packageId || !pkg || !platform) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <p className="text-[#5c6578]">Paketa nuk u gjet.</p>
        <Link href="/" className="mt-4 inline-block font-medium text-[#0a0f1a] hover:underline">
          Kthehu në kryefaqe
        </Link>
      </div>
    );
  }

  const serviceName = `${formatQuantity(pkg.quantity)} ${pkg.label} — ${platform.name}`;
  const total = pkg.priceEur;
  const instagramUsername = getInstagramOrderUsername();

  const handleInstagramOrder = async () => {
    setInstagramOpening(true);
    try {
      await openInstagramOrder(
        buildInstagramOrderMessage({
          platformName: platform.name,
          quantity: pkg.quantity,
          label: pkg.label,
          priceEur: total,
          targetLink,
        })
      );
    } finally {
      setInstagramOpening(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!user) {
      setError("Duhet të hysh me Google për të porositur.");
      return;
    }
    if (!firebaseReady) {
      setError("Firebase nuk është konfiguruar.");
      return;
    }
    if (!targetLink.trim()) {
      setError("Vendos linkun e profilit ose postimit.");
      return;
    }

    setSubmitting(true);
    try {
      const orderId = await createOrder({
        userId: user.uid,
        userEmail: user.email ?? "",
        platform: pkg.platform,
        serviceId: pkg.id,
        serviceName,
        targetLink: targetLink.trim(),
        quantity: pkg.quantity,
        totalPrice: total,
      });

      const idToken = await user.getIdToken();
      const res = await fetch("/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ orderId }),
      });

      const data = (await res.json()) as {
        invoiceUrl?: string;
        error?: string;
      };

      if (!res.ok || !data.invoiceUrl) {
        throw new Error(
          data.error ?? "Nuk u krijua pagesa crypto. Provo përsëri."
        );
      }

      window.location.href = data.invoiceUrl;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Gabim gjatë krijimit të porosisë."
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl bg-[#f4f6f9] px-4 py-10 min-h-[60vh]">
      <Link
        href={`/platform/${pkg.platform}`}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-[#5c6578] hover:text-[#0a0f1a]"
      >
        <ArrowLeft className="h-4 w-4" />
        Mbrapa
      </Link>

      <div
        className="mb-6 flex items-center gap-3 rounded-2xl p-5"
        style={
          platform.id === "instagram" || platform.id === "tiktok"
            ? { background: platform.gradient }
            : { backgroundColor: platform.color }
        }
      >
        <PlatformIcon icon={platform.icon} className="h-10 w-10" />
        <div>
          <p className="text-sm text-white/80">{platform.name}</p>
          <h1 className="text-xl font-bold text-white">{serviceName}</h1>
        </div>
      </div>

      {authLoading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
        </div>
      ) : !user ? (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#e8ecf1] bg-white p-6 text-center shadow-sm">
            <p className="text-[#5c6578]">Hyr për të vazhduar porosinë me crypto.</p>
            <Link
              href={`/auth?mode=signin&returnUrl=${encodeURIComponent(`/checkout?package=${packageId}`)}`}
              className="mt-4 inline-block rounded-full bg-[#0a0f1a] px-6 py-2.5 font-medium text-white hover:bg-[#1a2234]"
            >
              Hyr
            </Link>
          </div>

          <InstagramOrderButton
            onClick={handleInstagramOrder}
            loading={instagramOpening}
            username={instagramUsername}
          />
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-[#e8ecf1] bg-white p-6 shadow-sm"
        >
          <div className="rounded-xl bg-[#f4f6f9] p-4">
            <p className="text-sm text-[#5c6578]">Paketa e zgjedhur</p>
            <p className="text-2xl font-bold text-[#0a0f1a]">
              {formatQuantity(pkg.quantity)} {pkg.label}
            </p>
            {pkg.compareAtEur && (
              <p className="text-sm text-[#5c6578] line-through">
                €{pkg.compareAtEur.toFixed(2)}
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-[#0a0f1a]">
              Linku (profil / postim / video)
            </label>
            <input
              type="url"
              required
              placeholder="https://instagram.com/emri..."
              value={targetLink}
              onChange={(e) => setTargetLink(e.target.value)}
              className="w-full rounded-xl border border-[#e8ecf1] bg-[#f4f6f9] px-4 py-2.5 text-[#0a0f1a] focus:border-[#0a0f1a] focus:outline-none"
            />
          </div>

          <div className="flex items-center justify-between rounded-xl bg-[#f4f6f9] p-4">
            <span className="text-[#5c6578]">Totali</span>
            <span className="text-2xl font-bold text-[#0a0f1a]">
              €{total.toFixed(2)}
            </span>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-[#e8ecf1]/80 bg-[#f4f6f9]/80 p-4">
            <Bitcoin className="mt-0.5 h-5 w-5 shrink-0 text-[#0a0f1a]" />
            <p className="text-sm leading-relaxed text-[#5c6578]">
              Pagesa me <strong className="text-[#0a0f1a]">crypto</strong> përmes
              NOWPayments. Pas porosisë ridrejtohesh te adresa e pagesës; kur
              transaksioni konfirmohet, porosia shënohet automatikisht si e paguar.
            </p>
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0a0f1a] py-3.5 font-semibold text-white hover:bg-[#1a2234] disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Duke krijuar pagesën crypto...
              </>
            ) : (
              <>
                <Bitcoin className="h-5 w-5" />
                Paguaj me crypto
              </>
            )}
          </button>

          <InstagramOrderButton
            onClick={handleInstagramOrder}
            loading={instagramOpening}
            username={instagramUsername}
          />

          <p className="text-center text-xs text-[#5c6578]">
            Statusi përditësohet automatikisht te{" "}
            <Link href="/orders" className="font-medium text-[#0a0f1a] hover:underline">
              Porositë
            </Link>
            .
          </p>
        </form>
      )}
    </div>
  );
}

function InstagramOrderButton({
  onClick,
  loading,
  username,
}: {
  onClick: () => void | Promise<void>;
  loading: boolean;
  username: string;
}) {
  return (
    <div className="rounded-2xl border border-[#e8ecf1] bg-white p-4 shadow-sm">
      <button
        type="button"
        onClick={() => void onClick()}
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] py-3.5 font-semibold text-white transition hover:opacity-95 disabled:opacity-50"
      >
        {loading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <MessageCircle className="h-5 w-5" />
        )}
        Porosit tani në Instagram
      </button>
      <p className="mt-2 text-center text-xs text-[#5c6578]">
        Hap DM te @{username} — mesazhi i porosisë kopjohet automatikisht.
      </p>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
        </div>
      }
    >
      <CheckoutForm />
    </Suspense>
  );
}

