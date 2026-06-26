import { ServicesGrid } from "@/components/ServicesGrid";
import Link from "next/link";

export const metadata = {
  title: "Shërbimet | rrituSmm",
  description:
    "Followers, likes, views dhe më shumë për çdo platformë sociale — çmime transparente.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesGrid />
      <div className="border-t border-[#e8ecf1] bg-white py-12">
        <div className="mx-auto max-w-6xl px-4 text-center lg:px-6">
          <p className="text-[#5c6578]">Ke nevojë për llogari për të porositur?</p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/auth?mode=signin"
              className="rounded-full border-2 border-[#0a0f1a] px-6 py-2.5 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#f4f6f9]"
            >
              Hyr
            </Link>
            <Link
              href="/auth?mode=signup"
              className="rounded-full bg-[#c8f031] px-6 py-2.5 text-sm font-semibold text-[#0a0f1a] transition hover:bg-[#b8e020]"
            >
              Regjistrohu
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
