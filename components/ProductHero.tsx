"use client";

import { useState } from "react";
import type { ProductDef, RailItem } from "@/lib/products";
import { IconByKey } from "./IconResolver";
import { IconArrowRight } from "./Icons";
import { BeforeAfter } from "./BeforeAfter";
import { EditorShowcase } from "./EditorShowcase";

export function ProductHero({ product }: { product: ProductDef }) {
  return (
    <section className="relative cosmic-bg pt-10 pb-16">
      <div className="starfield" />
      <div className="grid-floor" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-12 items-center">
          {/* left — copy + features + CTAs */}
          <div>
            <div className="flex items-center gap-[10px] mb-3 text-[14px] text-[#8B90AE]">
              <span className="text-white font-semibold text-[16px]">{product.productName}</span>
              <span className="eyebrow-tag">{product.badge}</span>
            </div>

            <h1
              className="text-[44px] leading-[1.15] font-bold tracking-tight text-white m-0 mb-5"
              dangerouslySetInnerHTML={product.heroTitle}
            />

            <p className="text-[17px] leading-relaxed text-[#C7CBE0] m-0 mb-4 max-w-[520px]">
              {product.heroSub}
            </p>
            <p className="text-[14px] leading-[1.75] text-[#8B90AE] m-0 mb-6 max-w-[520px]">
              {product.heroDesc}
            </p>

            <div
              className="grid gap-4 mb-6 max-w-[540px]"
              style={{
                gridTemplateColumns: `repeat(${Math.min(4, product.featurePills.length)}, minmax(0, 1fr))`
              }}
            >
              {product.featurePills.map((f) => (
                <div key={f.title} className="flex flex-col gap-1.5">
                  <div className="w-9 h-9 rounded-lg bg-brand-500/12 border border-brand-500/28 text-brand-300 grid place-items-center mb-0.5">
                    <IconByKey iconKey={f.iconKey} size={16} />
                  </div>
                  <div className="text-[13px] font-semibold text-white">{f.title}</div>
                  <div className="text-[11px] text-[#5F647E] leading-snug">{f.sub}</div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button className="btn btn-lg btn-primary">立即体验</button>
              <button className="btn btn-lg btn-outline">
                查看 API 文档
                <IconArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* right — showcase */}
          <div className="relative">
            <ShowcaseSwitch product={product} />
            {product.rail && <FeatureRail items={product.rail} />}
          </div>
        </div>
      </div>
    </section>
  );
}

function ShowcaseSwitch({ product }: { product: ProductDef }) {
  const s = product.showcase;
  const railPad = product.rail ? "pr-[168px]" : "";
  return (
    <div className={`relative ${railPad}`}>
      <div className="relative">
        {/* glow ring under showcase */}
        <div
          className="absolute -inset-10 rounded-full pointer-events-none -z-10"
          style={{
            background:
              "radial-gradient(closest-side, rgba(124,92,255,0.35), transparent 70%)",
            filter: "blur(20px)"
          }}
        />
        {s.kind === "before-after" && s.beforeImg && s.afterImg && (
          <BeforeAfter
            beforeImg={s.beforeImg}
            afterImg={s.afterImg}
            beforeLabel={s.beforeLabel}
            afterLabel={s.afterLabel}
          />
        )}
        {s.kind === "editor" && <EditorShowcase product={product} />}
      </div>
    </div>
  );
}

function FeatureRail({ items }: { items: RailItem[] }) {
  return (
    <div
      className="absolute right-[-14px] top-[14px] bottom-[14px] w-[160px] rounded-xl border border-white/8 p-3 flex flex-col gap-2 backdrop-blur"
      style={{ background: "rgba(15, 17, 38, 0.85)" }}
    >
      {items.map((r) => (
        <div
          key={r.title}
          className="flex items-center gap-2 px-[10px] py-2 rounded-md bg-white/2 border border-white/4"
        >
          <div className="w-[26px] h-[26px] rounded bg-brand-500/16 text-brand-300 grid place-items-center shrink-0">
            <IconByKey iconKey={r.iconKey} size={13} />
          </div>
          <div className="min-w-0">
            <div className="text-[11.5px] font-semibold text-white truncate">{r.title}</div>
            <div className="text-[10px] text-[#5F647E] leading-tight truncate">{r.sub}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
