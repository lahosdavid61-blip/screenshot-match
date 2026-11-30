import type { MenuItem as Item } from "@/data/menu";

export function MenuItem({
  item,
  name,
  catLabel,
  priceLabel,
}: {
  item: Item;
  name: string;
  catLabel: string;
  priceLabel: string;
}) {
  return (
    <div className="group grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 border-b border-ivory/20 py-3.5 transition-colors duration-200 hover:border-primary/60 md:gap-x-6 md:py-4">
      <div className="min-w-0">
        <span className="block break-words font-display text-base font-semibold leading-snug tracking-tight md:text-xl">
          {name}
        </span>
        <span className="mt-1 block text-xs leading-tight text-ivory/55">{catLabel}</span>
      </div>
      <span className={`max-w-[10rem] text-right font-display text-sm leading-snug tabular-nums md:text-base ${item.price != null ? "font-semibold text-ivory" : "text-ivory/60"}`}>
        {item.price != null ? `${item.price} RSD` : priceLabel}
      </span>
    </div>
  );
}
