// 渲纪元 logo lockup.
// The mark is a "bracket" — two square corner brackets enclosing a value —
// matching the design system metaphor. Tinted with the brand violet.

export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="lg-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9374FC" />
          <stop offset="1" stopColor="#5B8CFF" />
        </linearGradient>
      </defs>
      {/* outer bracket */}
      <path
        d="M3 9V5h6M29 9V5h-6M3 23v4h6M29 23v4h-6"
        stroke="url(#lg-grad)"
        strokeWidth="2.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />
      {/* inner solid diamond */}
      <path
        d="m16 9 7 7-7 7-7-7 7-7z"
        fill="url(#lg-grad)"
        opacity="0.85"
      />
      <path
        d="m16 13 3 3-3 3-3-3 3-3z"
        fill="#0A0C17"
      />
    </svg>
  );
}

export function LogoLockup({ size = 28 }: { size?: number }) {
  return (
    <div className="flex items-center gap-[10px] select-none cursor-pointer">
      <LogoMark size={size} />
      <div className="flex items-center gap-2">
        <span
          className="text-[15px] font-bold text-white"
          style={{ letterSpacing: "0.02em" }}
        >
          渲纪元
        </span>
        <span className="ai-pill">AI 资源包</span>
      </div>
    </div>
  );
}
