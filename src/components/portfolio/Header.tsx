import { site } from "@/data/site";

const links = [
  { href: "#work", label: "Work" },
  { href: "#case-studies", label: "Case studies" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
] as const;

export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[1000] p-6 md:p-8">
      <div className="pointer-events-auto relative mx-auto flex max-w-[1200px] items-center justify-between rounded-full border border-[#E7E7E9]/80 bg-white/85 py-2 pl-3 pr-2 shadow-[0_4px_22px_rgba(116,130,151,0.15)] backdrop-blur-md">
        <a
          href="#top"
          className="relative z-10 shrink-0 font-semibold tracking-tight text-ink transition-colors hover:text-accent"
        >
          {site.name}
        </a>
        <nav
          aria-label="Primary"
          className="absolute inset-0 hidden items-center justify-center md:flex"
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-5 py-2 font-medium text-[18px] leading-6 tracking-[0.02em] text-ink transition-[background-color] duration-150 hover:bg-[rgba(24,29,31,0.1)]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="relative z-10 inline-flex items-center justify-center rounded-full bg-[#181D1F] px-5 py-2 no-underline transition-colors duration-150 hover:bg-[#232930] active:bg-[#3A4248]"
        >
          <span className="whitespace-nowrap font-medium text-[18px] leading-6 tracking-[0.02em] text-white max-md:text-[16px]">
            Let&apos;s talk
          </span>
        </a>
      </div>
      {/* Compact nav on small screens */}
      <nav
        aria-label="Primary mobile"
        className="pointer-events-auto mx-auto mt-3 flex max-w-[1200px] flex-wrap justify-center gap-1 md:hidden"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="rounded-full px-3 py-1.5 text-sm font-medium text-ink/90 hover:bg-[rgba(24,29,31,0.08)]"
          >
            {l.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
