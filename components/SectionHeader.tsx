interface Props {
  title: string;
  sub?: string;
  className?: string;
}

export function SectionHeader({ title, sub, className }: Props) {
  return (
    <header className={["text-center mb-8", className].filter(Boolean).join(" ")}>
      <h2 className="text-[28px] font-bold text-white tracking-tight m-0 mb-2">{title}</h2>
      {sub && <p className="text-[14px] text-[#8B90AE] m-0">{sub}</p>}
    </header>
  );
}
