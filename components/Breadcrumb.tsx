import Link from "next/link";
import { IconArrowRight } from "./Icons";

export function Breadcrumb({
  parts
}: {
  parts: { label: string; href?: string }[];
}) {
  return (
    <nav className="mx-auto max-w-[1240px] px-6 pt-4 pb-2 relative z-10">
      <div className="flex items-center gap-2 text-[13px] text-[#5F647E]">
        {parts.map((p, i) => {
          const isLast = i === parts.length - 1;
          return (
            <span key={i} className="flex items-center gap-2">
              {p.href ? (
                <Link href={p.href} className="text-[#8B90AE] hover:text-brand-300 transition-colors">
                  {p.label}
                </Link>
              ) : (
                <span className={isLast ? "text-[#C7CBE0]" : "text-[#8B90AE]"}>{p.label}</span>
              )}
              {!isLast && <IconArrowRight size={12} className="text-[#3E435A]" />}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
