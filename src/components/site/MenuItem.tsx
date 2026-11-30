import type { MenuItem as Item } from "@/data/menu";
import type { Lang } from "@/i18n/dict";

export function MenuItem({ item, name, lang }: { item: Item; name: string; lang: Lang }) {
  const size = item.size == null ? "" : new Intl.NumberFormat(lang === "sr" ? "sr-Latn" : lang, { maximumFractionDigits: 2 }).format(item.size) + " l";
  return (
    <div className="group grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 border-b border-ivory/15 py-3 transition-colors duration-200 hover:border-primary/60 md:py-3.5">
      <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5">
        <span className="min-w-0 break-words font-display text-sm font-semibold leading-snug md:text-base">{name}</span>
        {size && <span className="whitespace-nowrap text-xs tabular-nums text-ivory/60">{size}</span>}
      </div>
      <span className="text-right font-display text-sm font-semibold tabular-nums text-ivory md:text-base">{item.price}</span>
    </div>
  );
}
