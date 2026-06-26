import Link from "next/link";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-[#e8ecf1] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#5c6578]">
              Shërbime social media për biznese dhe krijues — followers, likes
              dhe views me dorëzim të shpejtë.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0a0f1a]">Shërbimet</h4>
            <ul className="mt-4 space-y-2 text-sm text-[#5c6578]">
              <li>
                <Link href="/services" className="hover:text-[#0a0f1a]">
                  Të gjitha platformat
                </Link>
              </li>
              <li>
                <Link href="/platform/instagram" className="hover:text-[#0a0f1a]">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="/platform/threads" className="hover:text-[#0a0f1a]">
                  Threads
                </Link>
              </li>
              <li>
                <Link href="/platform/spotify" className="hover:text-[#0a0f1a]">
                  Spotify
                </Link>
              </li>
              <li>
                <Link href="/platform/whatsapp" className="hover:text-[#0a0f1a]">
                  WhatsApp
                </Link>
              </li>
              <li>
                <Link href="/platform/kick" className="hover:text-[#0a0f1a]">
                  Kick
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0a0f1a]">Llogaria</h4>
            <ul className="mt-4 space-y-2 text-sm text-[#5c6578]">
              <li>
                <Link href="/orders" className="hover:text-[#0a0f1a]">
                  Porositë e mia
                </Link>
              </li>
              <li>
                <Link href="/" className="hover:text-[#0a0f1a]">
                  Shërbimet
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#0a0f1a]">Mbështetje</h4>
            <ul className="mt-4 space-y-2 text-sm text-[#5c6578]">
              <li>Email: support@rrituSmm.com</li>
              <li>Pagesë e sigurt online</li>
            </ul>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#e8ecf1] pt-8 text-sm text-[#5c6578] sm:flex-row">
          <p>© {new Date().getFullYear()} rrituSmm — Të gjitha të drejtat e rezervuara</p>
          <div className="flex gap-6">
            <span className="hover:text-[#0a0f1a]">Kushtet</span>
            <span className="hover:text-[#0a0f1a]">Privatësia</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
