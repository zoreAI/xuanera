import Link from "next/link";
import { HOME_CATEGORIES } from "@/lib/products";
import { IconByKey } from "./IconResolver";
import { IconArrowRight } from "./Icons";

export function CategoryGrid() {
  return (
    <div>
      {HOME_CATEGORIES.map((group) => (
        <section key={group.groupTitle} className="mb-8 last:mb-0">
          <div className="flex items-center gap-3 mb-4">
            <span className="dot-brand" />
            <h3 className="text-[18px] font-semibold text-white">{group.groupTitle}</h3>
          </div>
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: `repeat(${group.cards.length}, minmax(0, 1fr))`
            }}
          >
            {group.cards.map((card) => (
              <Link
                key={card.title}
                href={`/products/${card.slug}`}
                className="bg-cosmos-2 border border-white/8 rounded-xl p-5 flex flex-col gap-3 hover:border-brand-400 transition-colors group cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-md bg-brand-500/14 text-brand-300 grid place-items-center shrink-0">
                    <IconByKey iconKey={card.iconKey} size={16} />
                  </div>
                  <div className="text-[15px] font-semibold text-white">{card.title}</div>
                </div>
                <div className="w-full rounded-lg overflow-hidden bg-cosmos-3" style={{ aspectRatio: card.wide ? "16/6" : "16/10" }}>
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                </div>
                <p className="text-[12px] text-[#8B90AE] leading-relaxed min-h-[36px]">{card.desc}</p>
                <span
                  className="inline-flex items-center gap-1.5 self-start text-[12px] font-medium text-brand-300 px-2.5 py-1 rounded-full bg-brand-500/10 border border-brand-500/22 group-hover:bg-brand-500/15 transition-colors"
                >
                  {card.cta}
                  <IconArrowRight size={11} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
