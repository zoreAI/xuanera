import type { SmallCard } from "@/lib/products";
import { IconByKey } from "./IconResolver";

interface Props {
  cards: SmallCard[];
}

export function UseCases({ cards }: Props) {
  const cols = Math.max(4, Math.min(6, cards.length));
  return (
    <div
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {cards.map((c) => (
        <article
          key={c.title}
          className="bg-cosmos-2 border border-white/8 rounded-xl p-5 flex flex-col gap-2 hover:border-brand-400 transition-colors"
        >
          <div className="w-9 h-9 rounded-md bg-brand-500/10 text-brand-300 grid place-items-center mb-1">
            <IconByKey iconKey={c.iconKey} size={18} />
          </div>
          <div className="text-[14px] font-semibold text-white">{c.title}</div>
          <div className="text-[12px] text-[#8B90AE] leading-relaxed">{c.sub}</div>
        </article>
      ))}
    </div>
  );
}
