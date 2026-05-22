import type { SmallCard } from "@/lib/products";
import { IconByKey } from "./IconResolver";

interface Props {
  cards: SmallCard[];
}

export function Advantages({ cards }: Props) {
  const cols = Math.max(5, Math.min(6, cards.length));
  return (
    <div className="bg-gradient-to-b from-cosmos-2 to-cosmos-1 border border-white/8 rounded-2xl px-6 py-8 mt-6">
      <div
        className="grid gap-6"
        style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
      >
        {cards.map((c) => (
          <div key={c.title} className="flex gap-[14px] items-start">
            <div className="w-10 h-10 rounded-lg bg-brand-500/12 text-brand-300 grid place-items-center shrink-0">
              <IconByKey iconKey={c.iconKey} size={20} />
            </div>
            <div>
              <div className="text-[14px] font-semibold text-white mb-1">{c.title}</div>
              <div className="text-[12px] text-[#8B90AE] leading-relaxed">{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
