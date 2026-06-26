"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useScrolled } from "@/hooks/use-scrolled";
import { WordmarkLogo } from "./Logo";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { href: "/services", label: "Shërbimet" },
  { href: "/#si-funksionon", label: "Si funksionon" },
  { href: "/#platformat", label: "Platformat" },
];

export function Navbar() {
  const { user, loading, isAdmin, signOut } = useAuth();
  const pathname = usePathname();
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);
  const isHome = pathname === "/";
  const showWordmark = !isHome || scrolled;

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  const authButtons = (mobile = false) =>
    !loading && (
      <div
        className={
          mobile
            ? "flex flex-col gap-2"
            : "hidden flex-wrap items-center justify-end gap-2 md:flex md:gap-3"
        }
      >
        {user ? (
          <>
            <Link
              href="/profile"
              onClick={closeMobile}
              className={
                mobile
                  ? "rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f4f6f9]"
                  : "rounded-full border-2 border-[#0a0f1a] px-4 py-2 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9] md:px-5 md:py-2.5"
              }
            >
              Profili
            </Link>
            <Link
              href="/orders"
              onClick={closeMobile}
              className={
                mobile
                  ? "rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f4f6f9]"
                  : "rounded-full border-2 border-[#0a0f1a] px-4 py-2 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9] md:px-5 md:py-2.5"
              }
            >
              Porositë
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                onClick={closeMobile}
                className={
                  mobile
                    ? "rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f4f6f9]"
                    : "rounded-full border-2 border-[#0a0f1a] px-4 py-2 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9] md:px-5 md:py-2.5"
                }
              >
                Admin
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                signOut();
                closeMobile();
              }}
              className={
                mobile
                  ? "rounded-full border-2 border-[#0a0f1a] py-3 text-sm font-semibold"
                  : "rounded-full border-2 border-[#0a0f1a] px-4 py-2 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9] md:px-5 md:py-2.5"
              }
            >
              Dil
            </button>
          </>
        ) : (
          <>
            <Link
              href="/auth?mode=signin"
              onClick={closeMobile}
              className={
                mobile
                  ? "rounded-full border-2 border-[#0a0f1a] py-3 text-center text-sm font-semibold"
                  : "rounded-full border-2 border-[#0a0f1a] px-4 py-2 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9] md:px-5 md:py-2.5"
              }
            >
              Hyr
            </Link>
            <Link
              href="/auth?mode=signup"
              onClick={closeMobile}
              className={
                mobile
                  ? "rounded-full bg-[#c8f031] py-3 text-center text-sm font-semibold text-[#0a0f1a]"
                  : "rounded-full bg-[#c8f031] px-4 py-2 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#b8e020] md:px-5 md:py-2.5"
              }
            >
              Regjistrohu
            </Link>
          </>
        )}
      </div>
    );

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#e8ecf1] bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? "shadow-sm" : ""
      }`}
    >
      <div className="relative mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8 lg:px-12">
        <div className="min-w-[5.5rem] shrink-0">
          <WordmarkLogo
            className={`transition-opacity duration-300 ${
              showWordmark
                ? "opacity-100"
                : "pointer-events-none opacity-0 max-md:pointer-events-auto max-md:opacity-100"
            }`}
          />
        </div>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 md:flex lg:gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5c6578] transition hover:text-[#0a0f1a]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2 md:gap-3">
          {authButtons(false)}

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0a0f1a] text-[#0a0f1a] transition hover:bg-[#f4f6f9] md:hidden"
            aria-label={mobileOpen ? "Mbyll menunë" : "Hap menunë"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-[#0a0f1a]/20 md:hidden"
            aria-label="Mbyll menunë"
            onClick={closeMobile}
          />
          <div className="absolute left-0 right-0 top-full z-50 border-b border-[#e8ecf1] bg-white px-5 py-5 shadow-lg md:hidden sm:px-8">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0a0f1a] hover:bg-[#f4f6f9]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 border-t border-[#e8ecf1] pt-4">
              {authButtons(true)}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
