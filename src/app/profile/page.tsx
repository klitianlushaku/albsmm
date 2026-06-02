"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { getUserProfile, saveUserProfile } from "@/lib/users";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Loader2, User, Package, Shield, Save } from "lucide-react";

export default function ProfilePage() {
  const { user, loading: authLoading, isAdmin } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    getUserProfile(user.uid)
      .then((p) => {
        if (p) {
          setDisplayName(p.displayName);
          setPhone(p.phone ?? "");
        } else {
          setDisplayName(user.displayName ?? "");
        }
      })
      .catch(() =>
        setError(
          "Nuk u ngarkua profili. Kontrollo rregullat Firestore në konsol."
        )
      )
      .finally(() => setLoading(false));
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setError("");
    setMessage("");
    try {
      await saveUserProfile(user.uid, {
        email: user.email ?? "",
        displayName,
        phone,
      });
      setMessage("Profili u ruajt me sukses.");
    } catch {
      setError("Gabim gjatë ruajtjes. Provo përsëri.");
    } finally {
      setSaving(false);
    }
  };

  if (authLoading) {
    return (
      <div className="flex justify-center bg-[#f4f6f9] py-24">
        <Loader2 className="h-8 w-8 animate-spin text-[#0a0f1a]" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md bg-[#f4f6f9] px-4 py-20 text-center">
        <User className="mx-auto h-12 w-12 text-[#5c6578]" />
        <h1 className="mt-4 text-2xl font-bold text-[#0a0f1a]">Profili im</h1>
        <p className="mt-2 text-[#5c6578]">Hyr për të menaxhuar profilin dhe porositë.</p>
        <Link
          href="/auth?mode=signin&returnUrl=/profile"
          className="mt-6 inline-block rounded-full bg-[#0a0f1a] px-8 py-3 text-white"
        >
          Hyr
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#f4f6f9] min-h-[60vh]">
      <div className="border-b border-[#e8ecf1] bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 lg:px-6">
          <SectionLabel>Llogaria</SectionLabel>
          <h1 className="text-3xl font-bold text-[#0a0f1a]">Profili im</h1>
          <p className="mt-1 text-[#5c6578]">{user.email}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-10 lg:px-6">
        <div className="mb-6 grid gap-3 sm:grid-cols-2">
          <Link
            href="/orders"
            className="flex items-center gap-3 rounded-2xl border border-[#e8ecf1] bg-white p-4 shadow-sm hover:border-[#0a0f1a]/20"
          >
            <Package className="h-8 w-8 text-[#0a0f1a]" />
            <div>
              <p className="font-semibold text-[#0a0f1a]">Porositë e mia</p>
              <p className="text-sm text-[#5c6578]">Gjurmo statusin</p>
            </div>
          </Link>
          {isAdmin && (
            <Link
              href="/admin"
              className="flex items-center gap-3 rounded-2xl border border-[#e8ecf1] bg-white p-4 shadow-sm hover:border-[#0a0f1a]/20"
            >
              <Shield className="h-8 w-8 text-[#0a0f1a]" />
              <div>
                <p className="font-semibold text-[#0a0f1a]">Paneli Admin</p>
                <p className="text-sm text-[#5c6578]">Menaxho porositë</p>
              </div>
            </Link>
          )}
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin" />
          </div>
        ) : (
          <form
            onSubmit={handleSave}
            className="rounded-2xl border border-[#e8ecf1] bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-[#0a0f1a]">
              Të dhënat personale
            </h2>
            <p className="mt-1 text-sm text-[#5c6578]">
              Përditëso emrin dhe telefonin për kontakt.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-[#0a0f1a]">
                  Emri
                </label>
                <input
                  type="text"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full rounded-xl border border-[#e8ecf1] bg-[#f4f6f9] px-4 py-2.5"
                  placeholder="Emri yt"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-[#0a0f1a]">
                  Email
                </label>
                <input
                  type="email"
                  disabled
                  value={user.email ?? ""}
                  className="w-full rounded-xl border border-[#e8ecf1] bg-[#f4f6f9]/80 px-4 py-2.5 text-[#5c6578]"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-[#0a0f1a]">
                  Telefon (opsional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#e8ecf1] bg-[#f4f6f9] px-4 py-2.5"
                  placeholder="+355 6x xxx xxxx"
                />
              </div>
            </div>

            {message && (
              <p className="mt-4 text-sm text-emerald-700">{message}</p>
            )}
            {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={saving}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#0a0f1a] py-3 font-semibold text-white disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Save className="h-5 w-5" />
              )}
              Ruaj ndryshimet
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
