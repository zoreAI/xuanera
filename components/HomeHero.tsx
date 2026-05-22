"use client";

import { useState } from "react";
import { HOME_CAROUSEL } from "@/lib/products";
import { IconArrowLeft, IconArrowRight } from "./Icons";

export function HomeHero() {
  const [focusIdx, setFocusIdx] = useState(2);
  const N = HOME_CAROUSEL.length;

  return (
    <section className="relative cosmic-bg pt-10 pb-20">
      <div className="starfield" />
      <div className="grid-floor" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] gap-12 items-center">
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

          {/* right — phone carousel */}
          <div className="relative">
            <div className="absolute inset-0 grid place-items-center pointer-events-none">
              <span className="giant-ai">AI</span>
            </div>

            <div className="relative flex items-center gap-2.5 py-5 pb-12">
              {HOME_CAROUSEL.map((c, i) => (
                <div
                  key={c.seed}
                  onClick={() => setFocusIdx(i)}
                  className={[
                    "relative rounded-[22px] overflow-hidden bg-cosmos-3 border border-white/8 transition-transform cursor-pointer shrink-0",
                    i === focusIdx
                      ? "scale-[1.1] shadow-[0_24px_70px_rgba(124,92,255,0.30)] z-10"
                      : "shadow-[0_18px_50px_rgba(0,0,0,0.45)]"
                  ].join(" ")}
                  style={{
                    flex: "1 1 0",
                    aspectRatio: "9 / 16"
                  }}
                >
                  <img
                    src={`https://picsum.photos/seed/${c.seed}/400/700`}
                    alt={c.tag}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* tag */}
                  <div className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/55 text-white backdrop-blur border border-white/15">
                    {c.tag}
                  </div>
                  {/* bottom shine */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>
              ))}

              <button
                aria-label="prev"
                onClick={() => setFocusIdx((i) => (i - 1 + N) % N)}
                className="absolute -left-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cosmos-1/85 border border-white/8 text-white grid place-items-center hover:border-brand-400 hover:text-brand-300 transition-colors z-20 backdrop-blur"
              >
                <IconArrowLeft size={18} />
              </button>
              <button
                aria-label="next"
                onClick={() => setFocusIdx((i) => (i + 1) % N)}
                className="absolute -right-2 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-cosmos-1/85 border border-white/8 text-white grid place-items-center hover:border-brand-400 hover:text-brand-300 transition-colors z-20 backdrop-blur"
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
