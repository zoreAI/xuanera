"use client";

import { useEffect, useRef, useState } from "react";

interface Props {
  beforeImg: string;
  afterImg: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

// Draggable before/after comparison slider.
// The "after" image is clipped from the LEFT by `pos` (%).
export function BeforeAfter({
  beforeImg,
  afterImg,
  beforeLabel = "BEFORE",
  afterLabel = "AFTER",
  className = ""
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(52);
  const draggingRef = useRef(false);

  useEffect(() => {
    function move(clientX: number) {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = ((clientX - r.left) / r.width) * 100;
      setPos(Math.max(2, Math.min(98, p)));
    }
    function onMove(e: PointerEvent) {
      if (!draggingRef.current) return;
      move(e.clientX);
    }
    function onUp() {
      draggingRef.current = false;
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  const onDown = (e: React.PointerEvent) => {
    draggingRef.current = true;
    const r = wrapRef.current?.getBoundingClientRect();
    if (r) {
      const p = ((e.clientX - r.left) / r.width) * 100;
      setPos(Math.max(2, Math.min(98, p)));
    }
  };

  return (
    <div
      ref={wrapRef}
      onPointerDown={onDown}
      className={[
        "relative w-full rounded-2xl overflow-hidden bg-cosmos-3 border border-white/8 select-none cursor-ew-resize",
        className
      ].join(" ")}
      style={{ aspectRatio: "4 / 3" }}
    >
      {/* before image — full width */}
      <img src={beforeImg} alt="before" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
      {/* after — clipped to right of slider */}
      <div className="absolute inset-0 overflow-hidden" style={{ left: `${pos}%`, width: `${100 - pos}%` }}>
        <img
          src={afterImg}
          alt="after"
          className="absolute top-0 h-full object-cover pointer-events-none"
          style={{ width: `${(100 / (100 - pos)) * 100}%`, right: 0 }}
        />
      </div>

      {/* divider line + handle */}
      <div
        className="absolute top-0 bottom-0 w-[2px] bg-white pointer-events-none"
        style={{
          left: `${pos}%`,
          transform: "translateX(-50%)",
          boxShadow: "0 0 0 1px rgba(0,0,0,0.2), 0 0 14px rgba(124,92,255,0.4)"
        }}
      >
        <div
          className="absolute top-1/2 left-1/2 w-9 h-9 rounded-full bg-white grid place-items-center text-brand-500 font-bold"
          style={{
            transform: "translate(-50%, -50%)",
            boxShadow: "0 4px 14px rgba(0,0,0,0.3)",
            fontSize: "16px",
            letterSpacing: "-2px"
          }}
        >
          ‹›
        </div>
      </div>

      {/* labels */}
      <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-md bg-black/55 backdrop-blur text-[12px] font-semibold tracking-wider uppercase text-white">
        {beforeLabel}
      </div>
      <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-md bg-black/55 backdrop-blur text-[12px] font-semibold tracking-wider uppercase text-white">
        {afterLabel}
      </div>
    </div>
  );
}
