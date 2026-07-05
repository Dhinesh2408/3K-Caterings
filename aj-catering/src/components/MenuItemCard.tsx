import Image from "next/image";
import { EnquiryButtons } from "@/components/EnquiryButtons";
import { menuImages } from "@/lib/images";
import type { MenuCategory } from "@/lib/site";

type MenuItem = MenuCategory["items"][number];

function spiceStyles(spice: MenuItem["spice"]) {
  if (spice === "Hot") {
    return "bg-red-500/15 text-red-200 border border-red-500/25";
  }
  if (spice === "Medium") {
    return "bg-amber-500/15 text-amber-200 border border-amber-500/25";
  }
  return "bg-emerald-500/12 text-emerald-200 border border-emerald-500/20";
}

export function MenuItemCard({
  item,
  enquiryMessage,
  priority = false,
}: {
  item: MenuItem;
  enquiryMessage: string;
  priority?: boolean;
}) {
  const imageSrc = menuImages[item.id];
  const hasImage = Boolean(imageSrc);

  return (
    <article
      className={`group overflow-hidden rounded-2xl fire-border bg-[rgba(0,0,0,0.25)] ${
        hasImage ? "p-0" : "p-5"
      }`}
    >
      {hasImage && (
        <div className="relative w-full aspect-[5/4] sm:aspect-[4/3] overflow-hidden">
          <Image
            key={`${item.id}-${imageSrc}`}
            src={imageSrc}
            alt={`${item.name} — Chinese catering menu`}
            fill
            unoptimized
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <span
            className={`absolute top-3 right-3 rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide backdrop-blur-sm ${spiceStyles(item.spice)}`}
          >
            {item.spice}
          </span>
        </div>
      )}

      <div className={hasImage ? "p-4 sm:p-5" : ""}>
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-extrabold text-white leading-snug text-base sm:text-lg">
            {item.name}
          </h4>
          {!hasImage && (
            <span
              className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-bold tracking-wide ${spiceStyles(item.spice)}`}
            >
              {item.spice}
            </span>
          )}
        </div>

        <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{item.short}</p>

        <div className="mt-3 flex flex-wrap gap-2">
          {item.tags.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-zinc-200"
            >
              {t}
            </span>
          ))}
        </div>

        <details className="mt-4 group/details">
          <summary className="cursor-pointer select-none text-sm font-semibold text-[--gold] list-none flex items-center gap-2 min-h-[44px] sm:min-h-0">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[--gold]/30 bg-[--gold]/10 text-xs transition group-open/details:rotate-90">
              ›
            </span>
            Know more
          </summary>
          <p className="mt-1 text-sm text-zinc-300 leading-relaxed pb-1">
            {item.description}
          </p>
        </details>

        <div className="mt-4 sm:mt-5">
          <EnquiryButtons
            compact
            className="[&_a]:w-full sm:[&_a]:w-auto"
            message={`${enquiryMessage}\n\nItem: ${item.name}\nSpice: ${item.spice}`}
          />
        </div>
      </div>
    </article>
  );
}
