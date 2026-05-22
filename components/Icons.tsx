// Inline SVG icons. 1.5px stroke, 24px frame, square caps — per design system.
// Keeping these inline (vs Lucide dependency) so the preview can use the same source.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 18, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      strokeLinejoin="miter"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconSearch = (p: IconProps) => (
  <Base {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Base>
);
export const IconArrowRight = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 12h14" />
    <path d="m13 5 7 7-7 7" />
  </Base>
);
export const IconArrowLeft = (p: IconProps) => (
  <Base {...p}>
    <path d="M19 12H5" />
    <path d="m11 5-7 7 7 7" />
  </Base>
);
export const IconCheck = (p: IconProps) => (
  <Base {...p}>
    <path d="m5 12 5 5 9-11" />
  </Base>
);
export const IconUsers = (p: IconProps) => (
  <Base {...p}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </Base>
);
export const IconShield = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </Base>
);
export const IconChart = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 3v18h18" />
    <path d="m7 14 4-4 4 4 5-7" />
  </Base>
);
export const IconClock = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </Base>
);
export const IconSparkle = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
  </Base>
);
export const IconImage = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-5-5-9 9" />
  </Base>
);
export const IconVideo = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="14" height="14" rx="2" />
    <path d="m17 9 4-2v10l-4-2" />
  </Base>
);
export const IconWand = (p: IconProps) => (
  <Base {...p}>
    <path d="M15 4V2M15 16v-2M8 9h2M20 9h2M17.8 11.8l1.4 1.4M17.8 6.2l1.4-1.4M3 21l9-9" />
    <path d="M12.2 6.2 13.6 4.8" />
  </Base>
);
export const IconLayers = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 2 9 5-9 5-9-5 9-5z" />
    <path d="m3 12 9 5 9-5" />
    <path d="m3 17 9 5 9-5" />
  </Base>
);
export const IconLanguages = (p: IconProps) => (
  <Base {...p}>
    <path d="m5 8 6 6" />
    <path d="m4 14 6-6 2-3" />
    <path d="M2 5h12" />
    <path d="M7 2h1" />
    <path d="m22 22-5-10-5 10" />
    <path d="M14 18h6" />
  </Base>
);
export const IconWatermark = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M7 13h6M7 16h4" />
    <path d="m15 8 2 2-2 2" />
  </Base>
);
export const IconBag = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 7h12l-1 13H7L6 7z" />
    <path d="M9 7a3 3 0 1 1 6 0" />
  </Base>
);
export const IconPalette = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 22a10 10 0 1 1 10-10c0 3-3 3-5 3h-2a2 2 0 0 0-2 2v2c0 2-1 3-1 3z" />
    <circle cx="7.5" cy="10.5" r="1" />
    <circle cx="12" cy="7.5" r="1" />
    <circle cx="16.5" cy="10.5" r="1" />
  </Base>
);
export const IconBuilding = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="3" width="16" height="18" rx="1" />
    <path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" />
  </Base>
);
export const IconMegaphone = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 11v3a1 1 0 0 0 1 1h2l5 5V5L6 10H4a1 1 0 0 0-1 1z" />
    <path d="M16 8s3 1 3 4-3 4-3 4" />
  </Base>
);
export const IconGlobe = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </Base>
);
export const IconPlane = (p: IconProps) => (
  <Base {...p}>
    <path d="m22 2-7 20-3-9-9-3 19-8z" />
  </Base>
);
export const IconBook = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 4v16a2 2 0 0 0 2 2h14V2H6a2 2 0 0 0-2 2z" />
    <path d="M4 18h16" />
  </Base>
);
export const IconCrown = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 7l4 5 5-7 5 7 4-5v11H3V7z" />
  </Base>
);
export const IconRocket = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 11a4 4 0 0 1 4-4l7-3-3 7a4 4 0 0 1-4 4l-4-4z" />
    <path d="M9 11 5 15l4 4 4-4" />
    <path d="M7 17c-1 1-1 4-1 4s3 0 4-1" />
  </Base>
);
export const IconStar = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 2 3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-7z" />
  </Base>
);
export const IconChat = (p: IconProps) => (
  <Base {...p}>
    <path d="M21 12a8 8 0 1 1-3.5-6.6L21 4l-1.4 3.5A8 8 0 0 1 21 12z" />
  </Base>
);
export const IconPlay = (p: IconProps) => (
  <Base {...p}>
    <path d="m8 5 12 7-12 7V5z" />
  </Base>
);
export const IconBolt = (p: IconProps) => (
  <Base {...p}>
    <path d="m13 2-9 12h7l-1 8 9-12h-7l1-8z" />
  </Base>
);
export const IconLock = (p: IconProps) => (
  <Base {...p}>
    <rect x="4" y="11" width="16" height="11" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </Base>
);
export const IconCamera = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 7h4l2-3h6l2 3h4v13H3V7z" />
    <circle cx="12" cy="13" r="4" />
  </Base>
);
export const IconCompare = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M12 4v16M9 10l-3 2 3 2M15 10l3 2-3 2" />
  </Base>
);
export const IconWeChat = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 4C5 4 2 6.7 2 10c0 1.7.8 3.2 2 4.3L3 17l3-1.5c.9.3 2 .5 3 .5h.6c-.4-.7-.6-1.4-.6-2.2 0-3 3-5.3 6.5-5.3.5 0 1 .1 1.5.2C16 6.4 12.8 4 9 4z" />
    <path d="M22 14c0-2.6-2.5-4.7-5.5-4.7S11 11.4 11 14s2.5 4.7 5.5 4.7c.7 0 1.5-.1 2.1-.4l2.4 1.2-.7-2c.9-.7 1.7-1.7 1.7-3.5z" />
  </Base>
);
export const IconQQ = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 2c4 0 7 3 7 7 0 2-1 4-1 4l2 4-3-1c-1 1-3 2-5 2s-4-1-5-2l-3 1 2-4s-1-2-1-4c0-4 3-7 7-7z" />
  </Base>
);
export const IconWeibo = (p: IconProps) => (
  <Base {...p}>
    <path d="M10 11c-4 0-7 2-7 5s3 5 7 5 7-2 7-5-3-5-7-5z" />
    <circle cx="8.5" cy="15.5" r="1.5" />
    <circle cx="12.5" cy="14.5" r="1" />
    <path d="M16 4c2 0 4 2 4 4M16 7c1 0 2 1 2 2" />
  </Base>
);
export const IconGithub = (p: IconProps) => (
  <Base {...p}>
    <path d="M9 19c-4 1-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.7 11.7 0 0 0-6 0C7.7 2.8 6.7 3 6.7 3a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 5.3 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
  </Base>
);
export const IconMail = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 7 9-7" />
  </Base>
);
export const IconCpu = (p: IconProps) => (
  <Base {...p}>
    <rect x="5" y="5" width="14" height="14" rx="2" />
    <rect x="9" y="9" width="6" height="6" />
    <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
  </Base>
);
export const IconGears = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2v3M12 19v3M4.2 4.2l2.2 2.2M17.6 17.6l2.2 2.2M2 12h3M19 12h3M4.2 19.8l2.2-2.2M17.6 6.4l2.2-2.2" />
  </Base>
);
export const IconTarget = (p: IconProps) => (
  <Base {...p}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1" />
  </Base>
);
export const IconCardStack = (p: IconProps) => (
  <Base {...p}>
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <path d="M7 3h10M5 4.5h14" />
  </Base>
);
export const IconHexagon = (p: IconProps) => (
  <Base {...p}>
    <path d="m12 2 9 5v10l-9 5-9-5V7l9-5z" />
  </Base>
);
export const IconHeadset = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 14v-2a8 8 0 0 1 16 0v2" />
    <rect x="3" y="13" width="4" height="7" rx="1" />
    <rect x="17" y="13" width="4" height="7" rx="1" />
    <path d="M20 19a3 3 0 0 1-3 3h-2" />
  </Base>
);
