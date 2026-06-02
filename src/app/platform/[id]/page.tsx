import { notFound } from "next/navigation";
import Link from "next/link";
import { getPlatform } from "@/lib/platforms";
import { PlatformServices } from "@/components/PlatformServices";
import { PlatformIcon } from "@/components/PlatformIcon";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ArrowLeft } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PlatformPage({ params }: PageProps) {
  const { id } = await params;
  const platform = getPlatform(id);
  if (!platform) notFound();

  return (
    <div className="bg-[#f4f6f9] min-h-[60vh]">
      <div className="border-b border-[#e8ecf1] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 lg:px-6">
          <Link
            href="/services"
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-[#5c6578] hover:text-[#0a0f1a]"
          >
            <ArrowLeft className="h-4 w-4" />
            Kthehu te shërbimet
          </Link>

          <div
            className="flex items-center gap-5 rounded-[2rem] p-6 shadow-sm"
            style={
              platform.id === "instagram" || platform.id === "tiktok"
                ? { background: platform.gradient }
                : { backgroundColor: platform.color }
            }
          >
            <PlatformIcon icon={platform.icon} className="h-14 w-14" />
            <div>
              <SectionLabel>
                <span className="text-white/80">Çmimore</span>
              </SectionLabel>
              <h1 className="text-3xl font-bold text-white">{platform.name}</h1>
              <p className="text-white/85">Zgjidh sasinë dhe porosit direkt</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-10 lg:px-6">
        <PlatformServices platformId={platform.id} />
      </div>
    </div>
  );
}
