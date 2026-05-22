import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Brand violet — primary action color
        brand: {
          50: "#F4F1FF",
          100: "#E6DFFF",
          200: "#CFC1FF",
          300: "#B19BFF",
          400: "#9374FC",
          500: "#7C5CFF",
          600: "#6747E6",
          700: "#5538C7",
          800: "#41299E",
          900: "#2D1C72"
        },
        // Cosmic dark surfaces
        cosmos: {
          0: "#06070D",
          1: "#0A0C17",
          2: "#11142A",
          3: "#161A35",
          4: "#1F2348",
          5: "#2A2F5E"
        },
        // Marketplace referent colors — only when labelling the platform
        ref: {
          "1688": "#FF6A00",
          ozon: "#005BFF"
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "Noto Sans SC",
          "PingFang SC",
          "Microsoft YaHei",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        mono: [
          "JetBrains Mono",
          "SF Mono",
          "Menlo",
          "Consolas",
          "PingFang SC",
          "monospace"
        ],
        display: [
          "Inter",
          "Noto Sans SC",
          "PingFang SC",
          "sans-serif"
        ]
      },
      fontSize: {
        // overrides Tailwind defaults with our design-system scale (px values)
        "ds-11": ["11px", { lineHeight: "1.35" }],
        "ds-12": ["12px", { lineHeight: "1.35" }],
        "ds-13": ["13px", { lineHeight: "1.5" }],
        "ds-14": ["14px", { lineHeight: "1.5" }],
        "ds-16": ["16px", { lineHeight: "1.5" }],
        "ds-18": ["18px", { lineHeight: "1.35" }],
        "ds-20": ["20px", { lineHeight: "1.35" }],
        "ds-24": ["24px", { lineHeight: "1.2" }],
        "ds-30": ["30px", { lineHeight: "1.2" }],
        "ds-36": ["36px", { lineHeight: "1.15" }],
        "ds-48": ["48px", { lineHeight: "1.1" }]
      },
      borderRadius: {
        pill: "999px"
      },
      boxShadow: {
        "ring-brand": "0 0 0 3px rgba(124, 92, 255, 0.28)",
        "deep": "0 24px 60px rgba(0,0,0,0.45)",
        "glow-violet": "0 18px 50px rgba(124, 92, 255, 0.30)"
      },
      backgroundImage: {
        "violet-grad": "linear-gradient(120deg, #7C5CFF, #9374FC)",
        "blue-grad": "linear-gradient(120deg, #2A6FDB, #5B8CFF)",
        "orange-grad": "linear-gradient(120deg, #FF6A00, #FF9248)",
        "teal-grad": "linear-gradient(120deg, #0EA5A5, #14A06B)",
        "rose-grad": "linear-gradient(120deg, #DC3545, #FF6A8A)",
        "hero-glow":
          "radial-gradient(circle at 35% 30%, rgba(124,92,255,0.45), transparent 55%), radial-gradient(circle at 80% 20%, rgba(38,80,220,0.30), transparent 60%)"
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
