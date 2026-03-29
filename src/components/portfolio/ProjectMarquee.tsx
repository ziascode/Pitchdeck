import { projects } from "@/data/projects";

export function ProjectMarquee() {
  const labels = projects.map((p) => p.title);
  const doubled = [...labels, ...labels];

  return (
    <div className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3">
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#EAE4DC] max-md:rounded-[20px]">
          <div
            className="relative overflow-hidden py-5"
            aria-hidden
          >
            <div className="marquee-track animate-marquee flex w-max gap-0 pr-10">
              {doubled.map((label, i) => (
                <span
                  key={`${label}-${i}`}
                  className="inline-flex shrink-0 items-center font-serif text-lg font-medium tracking-[-0.015em] text-ink/55 sm:text-xl"
                >
                  <span className="px-6">{label}</span>
                  <span className="text-accent">·</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
