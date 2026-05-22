import { HOME_FEATURED } from "@/lib/products";
import { IconByKey } from "./IconResolver";
import { IconCheck } from "./Icons";

const CTA_CLASS = {
  violet: "btn-buy btn-buy-violet",
  blue:   "btn-buy btn-buy-blue",
  orange: "btn-buy btn-buy-orange",
  teal:   "btn-buy btn-buy-teal",
  green:  "btn-buy btn-buy-teal",
  rose:   "btn-buy btn-buy-rose"
} as const;

const TOP_BORDER: Record<string, string> = {
  violet: "#7C5CFF",
  blue:   "#2A6FDB",
  orange: "#FF6A00",
  teal:   "#0EA5A5",
  green:  "#14A06B",
  rose:   "#E15FFF"
};

export function FeaturedPricingGrid() {
  return (
    <div className="grid grid-cols-6 gap-3">
      {HOME_FEATURED.map((p, i) => (
        <article
          key={i}
          className="rounded-xl p-4 flex flex-col gap-3 bg-cosmos-2 border border-white/8"
          style={{ borderTopWidth: 2, borderTopColor: TOP_BORDER[p.category] }}
        >
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-white/4 text-brand-300 grid place-items-center shrink-0">
              <IconByKey iconKey={p.iconKey} size={14} />
            </div>
            <div>
              <div className="text-[13px] font-semibold text-white leading-tight">{p.label}</div>
              <div className="text-[10px] text-[#5F647E] mt-0.5">{p.kind}</div>
            </div>
          </div>
          <div className="w-full rounded-md overflow-hidden bg-cosmos-3" style={{ aspectRatio: "16/10" }}>
            <img
              src={`https://picsum.photos/seed/${p.imageSeed}/360/220`}
              alt={p.label}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-baseline gap-1 tabular-nums">
            <span className="text-[13px] text-brand-300 font-semibold">¥</span>
            <span className="text-[26px] font-bold text-white leading-none">{p.amount}</span>
            <span className="text-[11px] text-[#5F647E]">{p.qualifier}</span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#8B90AE] pb-2 border-b border-dashed border-white/8 tabular-nums">
            <span>= {p.totalUnits}</span>
            <span>{p.unitPrice}</span>
          </div>
          <ul className="flex-1 flex flex-col gap-1.5 list-none p-0 m-0 text-[11px] text-[#C7CBE0]">
            {p.features.slice(0, 4).map((f) => (
              <li key={f} className="flex items-start gap-1.5">
                <IconCheck size={11} className="text-brand-300 shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <button className={CTA_CLASS[p.category] + " h-9 text-[12px]"}>立即购买</button>
        </article>
      ))}
    </div>
  );
}
