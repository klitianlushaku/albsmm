"use client";

import { useAuth } from "@/context/AuthContext";

export function FirebaseBanner() {
  const { firebaseReady } = useAuth();
  if (firebaseReady) return null;

  return (
    <div className="border-b border-amber-200 bg-amber-50 px-4 py-2 text-center text-sm text-amber-900">
      Firebase nuk është konfiguruar. Krijo{" "}
      <code className="rounded bg-amber-100 px-1">.env.local</code> nga{" "}
      <code className="rounded bg-amber-100 px-1">.env.example</code>.
    </div>
  );
}
