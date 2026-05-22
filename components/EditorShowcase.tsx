// Editor-style showcase used by 渲纪元·静渲 (one-click detail-page generation).
// A faux editor — left canvas with a product detail page mock, right toolbar with
// page settings / typography / element controls.

import type { ProductDef } from "@/lib/products";
import { IconCheck } from "./Icons";

export function EditorShowcase({ product }: { product: ProductDef }) {
  const s = product.showcase;
  return (
    <div className="relative">
      <div
        className="relative grid rounded-2xl overflow-hidden border border-white/8 shadow-deep"
        style={{
          gridTemplateColumns: "1fr 200px",
          aspectRatio: "5 / 4",
          background: "linear-gradient(180deg, #1F1A33, #14112A)"
        }}
      >
        {/* left — detail-page mock */}
        <div className="relative m-[18px] rounded-xl overflow-hidden bg-gradient-to-b from-[#3B1F4F] to-[#1F0F33]">
          {/* product image */}
          <div className="absolute inset-x-0 top-0 h-[58%] bg-white/5">
            {s.editorImg && (
              <img
                src={s.editorImg}
                alt={s.editorTitle ?? "product"}
                className="w-full h-full object-cover"
              />
            )}
          </div>
          {/* product copy */}
          <div className="absolute inset-x-0 bottom-0 p-4 pt-3 bg-gradient-to-t from-black/80 to-transparent text-white">
            <div className="text-[16px] font-bold mb-0.5">{s.editorTitle}</div>
            <div className="text-[12px] text-white/75 mb-2">{s.editorSubtitle}</div>
            <ul className="text-[10.5px] space-y-1 text-white/80 mb-2">
              <li className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-full bg-orange-400/80 grid place-items-center">
                  <IconCheck size={8} />
                </span>
                强动力 · 细腻免渣
              </li>
              <li className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-full bg-orange-400/80 grid place-items-center">
                  <IconCheck size={8} />
                </span>
                智能预约 · 操作便捷
              </li>
              <li className="flex items-center gap-1">
                <span className="inline-block w-3 h-3 rounded-full bg-orange-400/80 grid place-items-center">
                  <IconCheck size={8} />
                </span>
                多重安全 · 使用安心
              </li>
            </ul>
            <div className="flex items-end justify-between">
              <div>
                <span className="text-orange-400 text-[22px] font-bold tabular-nums">{s.editorPrice}</span>
                <span className="text-orange-200/70 text-[10px] ml-1">限时优惠</span>
              </div>
              <button className="text-[10px] font-semibold bg-orange-500 text-white px-2.5 py-1 rounded">
                立即抢购
              </button>
            </div>
          </div>
        </div>

        {/* right — settings panel */}
        <div className="border-l border-white/8 p-4 flex flex-col gap-2.5 text-[11px]" style={{ background: "rgba(0,0,0,0.30)" }}>
          <div className="text-[10px] tracking-wider uppercase text-[#8B90AE] mb-1">页面设置</div>
          <PanelRow label="尺寸"   value="750 × 1334" />
          <PanelRow label="背景色" value="#FFFFFF" />

          <div className="text-[10px] tracking-wider uppercase text-[#8B90AE] mt-2 mb-1">文字设置</div>
          <PanelRow label="字体" value="思源黑体" />
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#8B90AE]">字号</span>
            <div className="flex items-center gap-1">
              <span className="px-1.5 py-0.5 rounded bg-white/6 text-white">14</span>
              <span className="text-[#8B90AE]">B</span>
              <span className="text-[#8B90AE] italic">I</span>
              <span className="text-[#8B90AE] underline">U</span>
            </div>
          </div>

          <div className="text-[10px] tracking-wider uppercase text-[#8B90AE] mt-2 mb-1">元素设置</div>
          <div className="grid grid-cols-3 gap-1 mb-2">
            {["≡", "≣", "≡", "⫶", "⋮", "⋯"].map((g, i) => (
              <div key={i} className="aspect-square rounded bg-white/4 grid place-items-center text-white/70">
                {g}
              </div>
            ))}
          </div>

          <button className="mt-auto h-7 rounded bg-brand-500 hover:bg-brand-600 transition-colors text-white text-[11px] font-semibold">
            导出页面
          </button>
        </div>
      </div>

      {/* category chip strip + thumbnails (overlaps bottom) */}
      <div className="absolute left-3.5 right-3.5 -bottom-7 rounded-xl bg-cosmos-1/95 border border-white/8 px-3 py-2.5 flex items-center gap-2 backdrop-blur">
        {["全部", "家电数码", "美食日护", "食品饮料", "家居生活", "服饰潮流"].map((c, i) => (
          <span
            key={c}
            className={[
              "text-[10px] px-2 py-1 rounded-full whitespace-nowrap",
              i === 0 ? "bg-brand-500 text-white" : "bg-white/4 text-[#8B90AE]"
            ].join(" ")}
          >
            {c}
          </span>
        ))}
        <div className="flex-1" />
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="w-9 h-9 rounded-md overflow-hidden bg-cosmos-3 shrink-0"
            style={{
              backgroundImage: `url(https://picsum.photos/seed/editor-thumb-${i}/80/80)`,
              backgroundSize: "cover"
            }}
          />
        ))}
      </div>
    </div>
  );
}

function PanelRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-[#8B90AE]">{label}</span>
      <span className="px-1.5 py-0.5 rounded bg-white/6 text-white tabular-nums max-w-[100px] truncate">
        {value}
      </span>
    </div>
  );
}
