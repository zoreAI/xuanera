"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogoLockup } from "./Logo";
import { IconSearch } from "./Icons";

const NAV_ITEMS: { label: string; href: string; match: (p: string) => boolean }[] = [
  { label: "首页",      href: "/",                 match: (p) => p === "/" },
  { label: "产品介绍",  href: "/products/jingxiang", match: (p) => p.startsWith("/products") },
  { label: "资源包",    href: "/packs",             match: (p) => p.startsWith("/packs") },
  { label: "API 接入",  href: "/api-docs",          match: (p) => p.startsWith("/api") },
  { label: "解决方案",  href: "/solutions",         match: (p) => p.startsWith("/solutions") },
  { label: "价格",      href: "/pricing",           match: (p) => p.startsWith("/pricing") },
  { label: "帮助中心",  href: "/help",              match: (p) => p.startsWith("/help") }
];

export function Nav() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();

  return (
    <header className="sticky top-0 z-50 nav-shell border-b border-white/8">
      <div className="mx-auto max-w-[1240px] px-6 h-16 grid grid-cols-[auto_1fr_auto] items-center gap-8">
        <Link href="/" aria-label="返回首页">
          <LogoLockup />
        </Link>

        <nav className="flex items-center justify-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = item.match(pathname);
            return (
              <button
                key={item.label}
                onClick={() => router.push(item.href)}
                className={[
                  "relative px-[14px] py-2 text-[14px] font-medium rounded-md transition-colors",
                  isActive
                    ? "text-white"
                    : "text-[#C7CBE0] hover:text-white hover:bg-white/5"
                ].join(" ")}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-[14px] right-[14px] bottom-[2px] h-[2px] bg-brand-400 rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 w-[220px] h-9 px-3 rounded-full bg-white/4 border border-white/8 text-[13px] text-[#5F647E]">
            <IconSearch size={14} />
            <input
              type="text"
              placeholder="搜索功能 / 资源包"
              className="flex-1 min-w-0 bg-transparent border-0 outline-none text-[#C7CBE0]"
            />
          </div>
          <button className="btn btn-ghost">登录</button>
          <button className="btn btn-primary">注册</button>
        </div>
      </div>
    </header>
  );
}
