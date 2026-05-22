"use client";

import { useState } from "react";
import { HOME_CAROUSEL } from "@/lib/products";
import { IconArrowLeft, IconArrowRight } from "./Icons";

// Distance-from-focus → height multiplier. Center peaks, sides step down.
const HEIGHT_BY_DISTANCE = [1.0, 0.78, 0.66, 0.58];

export function HomeHero() {
  const [focusIdx, setFocusIdx] = useState(2);
  const N = HOME_CAROUSEL.length;

  return (
    <section className="relative cosmic-bg pt-10 pb-20 overflow-hidden">
      <div className="starfield" />
      <div className="grid-floor" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)] gap-10 items-center">
          {/* left — copy + CTAs */}
          <div>
            <h1 className="text-[48px] leading-[1.15] font-bold tracking-tight text-white m-0 mb-5">
              AI 赋能，
              <br />
              <span className="text-grad-violet">图像处理新体验</span>
            </h1>
            <p className="text-[16px] text-[#C7CBE0] leading-relaxed mb-2 max-w-[460px]">
              强大的 AI 技术，让图片与视频处理更简单，更高效
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2.5 list-none p-0 m-0 mb-6 text-[13px] text-[#C7CBE0]">
              <li className="flex items-center gap-2"><span className="dot-brand" />智能高效处理</li>
              <li className="flex items-center gap-2"><span className="dot-brand" />批量处理更省时</li>
              <li className="flex items-center gap-2"><span className="dot-brand" />稳定可靠输出</li>
            </ul>
            <div className="flex items-center gap-3">
              <button className="btn btn-lg btn-primary">立即购买资源包</button>
              <button className="btn btn-lg btn-outline">
                查看 API 文档
                <IconArrowRight size={14} />
              </button>
            </div>
          </div>

          {/* right — phone carousel (peak-shaped) */}
          <div className="relative">
            {/* Giant AI text behind the row, anchored bottom-right area */}
            <div className="absolute inset-0 pointer-events-none flex items-end justify-end pb-10 pr-12">
              <span className="giant-ai">AI</span>
            </div>

            {/* Glow under the focal phone */}
            <div
              className="absolute pointer-events-none transition-all duration-300"
              style={{
                left: `${(focusIdx + 0.5) * (100 / N)}%`,
                bottom: "32px",
                transform: "translateX(-50%)",
                width: "240px",
                height: "60px",
                background:
                  "radial-gradient(ellipse at center, rgba(124,92,255,0.55) 0%, rgba(124,92,255,0.18) 40%, transparent 70%)",
                filter: "blur(8px)",
                zIndex: 1
              }}
            />

            <div className="relative flex items-end gap-2 py-5 pb-12 min-h-[460px]">
              {HOME_CAROUSEL.map((c, i) => {
                const dist = Math.min(Math.abs(i - focusIdx), HEIGHT_BY_DISTANCE.length - 1);
                const hMul = HEIGHT_BY_DISTANCE[dist];
                const isFocus = i === focusIdx;
                return (
                  <div
                    key={c.seed}
                    onClick={() => setFocusIdx(i)}
                    className={[
                      "relative rounded-[20px] overflow-hidden bg-cosmos-3 border transition-all duration-300 cursor-pointer shrink-0",
                      isFocus
                        ? "border-brand-400/60 shadow-[0_30px_80px_-10px_rgba(124,92,255,0.55),0_8px_24px_rgba(0,0,0,0.5)] z-10"
                        : "border-white/8 shadow-[0_18px_40px_rgba(0,0,0,0.5)] hover:border-white/20"
                    ].join(" ")}
                    style={{
                      flex: "1 1 0",
                      aspectRatio: "9 / 19",
                      height: `${Math.round(420 * hMul)}px`,
                      // give focal phone an extra outward push so it dominates width too
                      maxWidth: isFocus ? "none" : "110px"
                    }}
                  >
                    <img
                      src={`https://picsum.photos/seed/${c.seed}/400/700`}
                      alt={c.tag}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {/* tag */}
                    <div
                      className={[
                        "absolute top-2.5 left-1/2 -translate-x-1/2 font-semibold rounded-full bg-black/60 text-white backdrop-blur border border-white/20 whitespace-nowrap",
                        isFocus ? "text-[12px] px-3 py-1" : "text-[10px] px-2 py-0.5"
                      ].join(" ")}
                    >
                      {c.tag}
                    </div>
                    {/* bottom shine */}
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                  </div>
                );
              })}

              <button
                aria-label="prev"
                onClick={() => setFocusIdx((i) => (i - 1 + N) % N)}
                className="absolute -left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cosmos-1/85 border border-white/10 text-white grid place-items-center hover:border-brand-400 hover:text-brand-300 transition-colors z-20 backdrop-blur"
              >
                <IconArrowLeft size={18} />
              </button>
              <button
                aria-label="next"
                onClick={() => setFocusIdx((i) => (i + 1) % N)}
                className="absolute -right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cosmos-1/85 border border-white/10 text-white grid place-items-center hover:border-brand-400 hover:text-brand-300 transition-colors z-20 backdrop-blur"
              >
                <IconArrowRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
