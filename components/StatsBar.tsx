import { STATS } from "@/lib/products";
import { IconByKey } from "./IconResolver";

export function StatsBar() {
  return (
    <div className="mx-auto max-w-[1240px] px-6 -mt-8 relative z-10">
      <div className="glass-panel border border-white/8 rounded-xl px-6 py-5 grid grid-cols-4 gap-6">
        {STATS.map((s) => (
          <div key={s.label} className="flex items-center gap-[14px]">
            <div className="w-11 h-11 rounded-lg bg-brand-500/12 border border-brand-500/28 text-brand-300 grid place-items-center shrink-0">
              <IconByKey iconKey={s.iconKey} size={20} />
            </div>
            <div>
              <div className="text-[24px] font-bold text-white tabular-nums leading-tight">
                {s.value}
              </div>
              <div className="text-[12px] text-[#8B90AE] mt-[2px]">{s.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
