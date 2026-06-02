import Link from "next/link";
import type { ServiceItem } from "@/lib/services-data";
import { SERVICE_TYPE_LABELS } from "@/lib/services-data";
import { formatQuantity } from "@/lib/services-packages";
import { ArrowRight } from "lucide-react";

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/checkout?service=${service.id}`}
      className="card-hover group block rounded-2xl border border-[#e8ecf1] bg-white p-6"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="rounded-md bg-[#c8f031]/40 px-2 py-0.5 text-[10px] font-bold tracking-wider text-[#0a0f1a]">
          {SERVICE_TYPE_LABELS[service.type].toUpperCase()}
        </span>
        <span className="text-sm font-semibold text-[#0a0f1a]">
          nga €{service.pricePerUnit.toFixed(2)} / {service.unitSize}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-[#0a0f1a] group-hover:underline">
        {service.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5c6578]">
        {service.description}
      </p>
      <p className="mt-4 flex items-center gap-1 text-xs text-[#5c6578]">
        Min {formatQuantity(service.minQuantity)} — Max{" "}
        {formatQuantity(service.maxQuantity)}
        <ArrowRight className="ml-auto h-4 w-4 text-[#0a0f1a] opacity-0 transition group-hover:opacity-100" />
      </p>
    </Link>
  );
}
