import type { SaleItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";

export function ItemCard({ item }: { item: SaleItem }) {
  const cover = item.images[0];

  return (
    <article className="group relative z-0 block border-b border-zinc-200 py-4 transition-transform duration-150 hover:z-20 hover:-translate-y-px">
      <div className="grid gap-4 md:grid-cols-[72px_minmax(0,1fr)_auto] md:items-center md:gap-5">
        {cover ? (
          <div className="relative overflow-visible rounded-lg bg-zinc-100 md:h-[72px] md:w-[72px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.url}
              alt={cover.alt}
              className="relative z-10 hidden h-full w-full rounded-lg object-cover md:block"
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={cover.url}
              alt={cover.alt}
              className="aspect-[4/3] w-full rounded-lg object-cover md:hidden"
            />
            <div className="pointer-events-none absolute inset-0 z-20 hidden origin-center scale-100 overflow-hidden rounded-lg bg-zinc-100 opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.12)] md:block md:group-hover:opacity-100 md:group-hover:scale-[1.85]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={cover.url}
                alt={cover.alt}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        ) : (
          <div className="hidden h-[72px] w-[72px] rounded-lg bg-zinc-100 md:block" />
        )}

        <div className="flex items-start justify-between gap-4 md:contents">
          <div className="space-y-1 md:min-w-0">
            <div className="flex items-center gap-3">
              <p className="text-[13px] font-medium tracking-[0.02em] text-black">{item.title}</p>
              <StatusBadge status={item.status} />
            </div>
            <p className="text-[12px] text-zinc-500">
              {item.room} / {item.category}
              {item.bundleLabel ? ` / ${item.bundleLabel}` : ""}
            </p>
          </div>
          <p className="text-[13px] font-medium text-black md:text-right">
            {formatPrice(item.price)}
          </p>
        </div>
      </div>

    </article>
  );
}
