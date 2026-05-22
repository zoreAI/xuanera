import type { Tier, TierColor } from "@/lib/products";
import { IconByKey } from "./IconResolver";
import { IconCheck } from "./Icons";

const CTA_CLASS: Record<TierColor, string> = {
  violet: "btn-buy btn-buy-violet",
  blue:   "btn-buy btn-buy-blue",
  orange: "btn-buy btn-buy-orange",
  teal:   "btn-buy btn-buy-teal",
  green:  "btn-buy btn-buy-teal",
  rose:   "btn-buy btn-buy-rose"
};

export function PricingTiers({ tiers }: { tiers: Tier[] }) {
  return (
    <div className="grid grid-cols-3 gap-5 max-w-[960px] mx-auto">
      {tiers.map((t) => (
        <article
          key={t.name}
          className={[
            "relative rounded-xl p-6 flex flex-col gap-4",
            t.featured
              ? "border border-brand-400 bg-gradient-to-b from-brand-500/8 to-brand-500/2 shadow-glow-violet"
              : "border border-white/8 bg-cosmos-2"
          ].join(" ")}
        >
          {t.featured && (
            <span className="absolute -top-2.5 right-[18px] bg-brand-500 text-white text-[11px] font-semibold px-3 py-1 rounded-full tracking-wider">
              推荐
            </span>
          )}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/4 border border-white/8 text-brand-300 grid place-items-center shrink-0">
              <IconByKey iconKey={t.iconKey} size={18} />
            </div>
            <div>
              <div className="text-[16px] font-semibold text-white">{t.name}</div>
              <div className="text-[12px] text-[#8B90AE]">{t.audience}</div>
            </div>
          </div>

          <div className="flex items-baseline gap-1.5 tabular-nums">
            <span className="text-[22px] text-brand-300 font-semibold">¥</span>
            <span className="text-[44px] font-bold text-white leading-none">{t.amount}</span>
            <span className="text-[13px] text-[#8B90AE]">{t.qualifier}</span>
          </div>
          <div className="text-[13px] text-[#C7CBE0] tabular-nums pb-2 border-b border-dashed border-white/8 flex items-center justify-between">
            <span>= {t.totalUnits}</span>
            <span className="text-[#8B90AE]">{t.unitPrice}</span>
          </div>

          <ul className="flex flex-col gap-[10px] flex-1 list-none p-0 m-0">
            {t.features.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[13px] text-[#C7CBE0] leading-snug">
                <IconCheck size={14} className="text-brand-300 shrink-0 mt-[2px]" />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <button className={CTA_CLASS[t.ctaColor]}>{t.cta}</button>
        </article>
      ))}
    </div>
  );
}
