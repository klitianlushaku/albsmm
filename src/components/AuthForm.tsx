"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Loader2, ShieldCheck, Zap, BarChart3 } from "lucide-react";

function GoogleIcon() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function AuthFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode") === "signup" ? "signup" : "signin";
  const returnUrl = searchParams.get("returnUrl") ?? "/orders";

  const { user, loading, signInWithGoogle, firebaseReady } = useAuth();
  const [activeTab, setActiveTab] = useState<"signin" | "signup">(mode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setActiveTab(mode);
  }, [mode]);

  useEffect(() => {
    if (!loading && user) {
      router.replace(returnUrl);
    }
  }, [user, loading, router, returnUrl]);

  const handleGoogle = async () => {
    setError("");
    setSubmitting(true);
    try {
      if (!firebaseReady) {
        setError("Firebase nuk është konfiguruar. Kontrollo .env.local");
        return;
      }
      await signInWithGoogle();
      router.push(returnUrl);
    } catch {
      setError("Hyrja dështoi. Provo përsëri ose përdor një llogari tjetër Google.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-[#0a0f1a]" />
      </div>
    );
  }

  return (
    <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-6xl overflow-hidden rounded-3xl border border-[#e8ecf1] bg-white shadow-2xl lg:grid-cols-2">
      {/* Brand panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-[#0a0f1a] p-8 text-white sm:p-10 lg:p-12">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c8f031]/25 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#c8f031]/15 blur-3xl"
          aria-hidden
        />
        <div className="relative">
          <Link
            href="/"
            className="text-3xl font-bold lowercase tracking-tight text-white hover:opacity-90"
          >
            rrituSmm
          </Link>
          <p className="mt-6 max-w-sm text-lg font-medium leading-snug text-white/90">
            Panel SMM në shqip — followers, likes dhe views për çdo platformë.
          </p>
        </div>
        <ul className="relative mt-10 space-y-4 text-sm text-white/75">
          <li className="flex items-center gap-3">
            <Zap className="h-5 w-5 shrink-0 text-[#c8f031]" />
            Porosi e shpejtë me Google
          </li>
          <li className="flex items-center gap-3">
            <BarChart3 className="h-5 w-5 shrink-0 text-[#c8f031]" />
            Gjurmo porositë në kohë reale
          </li>
          <li className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 shrink-0 text-[#c8f031]" />
            Çmime transparente para pagesës
          </li>
        </ul>
      </div>

      {/* Form panel */}
      <div className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
        <div className="mx-auto w-full max-w-sm">
          <h1 className="text-2xl font-bold text-[#0a0f1a]">
            {activeTab === "signin" ? "Mirë se u ktheve" : "Krijo llogari"}
          </h1>
          <p className="mt-2 text-sm text-[#5c6578]">
            {activeTab === "signin"
              ? "Hyr për të parë porositë dhe profilin tënd."
              : "Regjistrohu me Google dhe fillo porosinë e parë."}
          </p>

          <div className="mt-8 flex rounded-full bg-[#f4f6f9] p-1">
            <Link
              href="/auth?mode=signin"
              className={`flex-1 rounded-full py-2.5 text-center text-sm font-semibold transition ${
                activeTab === "signin"
                  ? "bg-white text-[#0a0f1a] shadow-sm"
                  : "text-[#5c6578] hover:text-[#0a0f1a]"
              }`}
            >
              Hyr
            </Link>
            <Link
              href="/auth?mode=signup"
              className={`flex-1 rounded-full py-2.5 text-center text-sm font-semibold transition ${
                activeTab === "signup"
                  ? "bg-white text-[#0a0f1a] shadow-sm"
                  : "text-[#5c6578] hover:text-[#0a0f1a]"
              }`}
            >
              Regjistrohu
            </Link>
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={submitting}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full border-2 border-[#e8ecf1] bg-white py-3.5 text-sm font-semibold text-[#0a0f1a] transition hover:border-[#0a0f1a]/20 hover:bg-[#f4f6f9] disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <GoogleIcon />
            )}
            Vazhdo me Google
          </button>

          {error && (
            <p className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <p className="mt-8 text-center text-xs leading-relaxed text-[#5c6578]">
            Duke vazhduar, pranon që përdorim Google Auth për hyrje të sigurt.
            Nuk ruajmë fjalëkalime — vetëm email dhe profili yt.
          </p>

          <Link
            href="/services"
            className="mt-6 block text-center text-sm font-medium text-[#0a0f1a] hover:underline"
          >
            Shiko shërbimet pa u regjistruar →
          </Link>
        </div>
      </div>
    </div>
  );
}

export function AuthForm() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[70vh] items-center justify-center">
          <Loader2 className="h-10 w-10 animate-spin text-[#0a0f1a]" />
        </div>
      }
    >
      <AuthFormInner />
    </Suspense>
  );
}
