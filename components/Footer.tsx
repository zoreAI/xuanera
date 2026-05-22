import Link from "next/link";
import { LogoLockup } from "./Logo";
import { IconWeChat, IconQQ, IconWeibo, IconGithub, IconMail } from "./Icons";

const FOOTER_COLS: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "产品",
    links: [
      { label: "AI 资源包",   href: "/packs" },
      { label: "API 接入",    href: "/api-docs" },
      { label: "价格",        href: "/pricing" }
    ]
  },
  {
    title: "解决方案",
    links: [
      { label: "电商行业",    href: "/solutions/ecommerce" },
      { label: "跨境电商",    href: "/solutions/cross-border" },
      { label: "企业服务",    href: "/solutions/enterprise" }
    ]
  },
  {
    title: "支持",
    links: [
      { label: "帮助中心",    href: "/help" },
      { label: "API 文档",    href: "/api-docs" },
      { label: "联系我们",    href: "/contact" }
    ]
  }
];

export function Footer({ tagline }: { tagline: string }) {
  return (
    <footer className="border-t border-white/8 bg-cosmos-0 mt-16 pt-12 pb-6">
      <div className="mx-auto max-w-[1240px] px-6">
        <div className="grid grid-cols-[1.6fr_repeat(3,1fr)_auto] gap-8">
          <div>
            <LogoLockup />
            <p className="mt-3 max-w-[260px] text-[12px] text-[#8B90AE] leading-relaxed">
              {tagline}
            </p>
            <p className="mt-2 max-w-[260px] text-[12px] text-[#5F647E] leading-relaxed">
              专注于 AI 图像 & 视频处理技术，致力于为开发者和企业提供高效、高质的 API 服务。
            </p>
          </div>
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div className="text-[13px] font-semibold text-white mb-3">{col.title}</div>
              <ul className="flex flex-col gap-[10px] list-none p-0 m-0">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-[12px] text-[#8B90AE] hover:text-brand-300 transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <div className="text-[13px] font-semibold text-white mb-3">关注我们</div>
            <div className="flex gap-[10px]">
              {[IconWeChat, IconQQ, IconWeibo, IconGithub, IconMail].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 grid place-items-center rounded-md bg-white/4 border border-white/8 text-[#8B90AE] hover:text-brand-300 hover:border-brand-400 transition-colors"
                  aria-label="social"
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t border-white/4 text-center text-[11px] text-[#5F647E]">
          © 2024 渲纪元 版权所有 &nbsp; 粤ICP备2024000000号-1
        </div>
      </div>
    </footer>
  );
}
