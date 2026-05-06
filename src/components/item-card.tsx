import type { SaleItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";

export function ItemCard({ item }: { item: SaleItem }) {
  const previewImages = item.images.slice(0, 2);
  const hasGallery = previewImages.length > 1;
  const cover = previewImages[0];

  return (
    <article className="group relative z-0 block border-b border-zinc-200 py-4 transition-transform duration-150 hover:z-20 hover:-translate-y-px">
      <div
        className={[
          "grid gap-4 md:items-center md:gap-5",
          hasGallery
            ? "md:grid-cols-[148px_minmax(0,1fr)_auto]"
            : "md:grid-cols-[72px_minmax(0,1fr)_auto]",
        ].join(" ")}
      >
        {cover ? (
          <div
            className={[
              "relative overflow-visible rounded-md bg-zinc-100",
              hasGallery ? "md:h-[72px] md:w-[148px]" : "md:h-[72px] md:w-[72px]",
            ].join(" ")}
          >
            <div
              className={[
                "relative z-10 hidden h-full md:grid",
                hasGallery ? "grid-cols-2 gap-1" : "grid-cols-1",
              ].join(" ")}
            >
              {previewImages.map((image) => (
                <img
                  key={image.id}
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full rounded-md object-cover"
                />
              ))}
            </div>
            <div className={["grid md:hidden", hasGallery ? "grid-cols-2 gap-1" : "grid-cols-1"].join(" ")}>
              {previewImages.map((image) => (
                <img
                  key={image.id}
                  src={image.url}
                  alt={image.alt}
                  className="aspect-[4/3] w-full rounded-md object-cover"
                />
              ))}
            </div>
            <div
              className={[
                "pointer-events-none absolute inset-0 z-20 hidden origin-center scale-100 overflow-hidden rounded-md bg-zinc-100 opacity-0 shadow-[0_10px_30px_rgba(0,0,0,0.12)] md:group-hover:opacity-100 md:group-hover:scale-[2.05]",
                hasGallery ? "md:grid md:grid-cols-2 md:gap-1" : "md:block",
              ].join(" ")}
            >
              {previewImages.map((image) => (
                <img
                  key={image.id}
                  src={image.url}
                  alt={image.alt}
                  className="h-full w-full rounded-md object-cover"
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="hidden h-[72px] w-[72px] rounded-md bg-zinc-100 md:block" />
        )}

        <div className="flex items-start justify-between gap-4 md:contents">
          <div className="space-y-1 md:min-w-0">
            <p className="text-[13px] font-medium tracking-[0.02em] text-black">{item.title}</p>
            {item.description ? (
              <p className="text-[12px] text-zinc-500">{item.description}</p>
            ) : null}
            {item.bundleLabel ? (
              <p className="text-[12px] text-zinc-500">{item.bundleLabel}</p>
            ) : null}
          </div>
          {item.price !== null ? (
            <p className="text-[13px] font-medium text-black md:text-right">
              {formatPrice(item.price)}
            </p>
          ) : null}
        </div>
      </div>

    </article>
  );
}
