import Image from "next/image";
import { Reveal } from "@/components/portfolio/Reveal";
import { projects } from "@/data/projects";

export function ProjectGrid() {
  return (
    <section
      id="work"
      className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-white px-6 py-16 ring-1 ring-[#E7E7E9] sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                Selected work
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                Sites and campaigns, end to end.
              </h2>
              
            </Reveal>

            <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:gap-8">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={0.06 * i}>
                  <li>
                    <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#E7E7E9] bg-white shadow-[0_4px_22px_rgba(116,130,151,0.12)] transition hover:border-accent/30 hover:shadow-[0_8px_28px_rgba(116,130,151,0.18)]">
                      <div className="relative aspect-[16/10] overflow-hidden bg-ink/5">
                        <Image
                          src={project.screenshot}
                          alt=""
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/[0.06] to-transparent" />
                      </div>
                      <div className="flex flex-1 flex-col px-5 py-4 sm:px-6 sm:py-5">
                        <h3 className="font-serif text-lg font-semibold tracking-[-0.015em] text-ink sm:text-xl">
                          {project.title}
                        </h3>
                        <p className="pitch-p mt-1 text-ink-muted">
                          {project.description}
                        </p>
                        {project.href ? (
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-4 inline-flex w-fit text-sm font-semibold text-accent transition group-hover:text-accent-hover"
                          >
                            Visit site
                            <span
                              className="ml-1 transition group-hover:translate-x-0.5"
                              aria-hidden
                            >
                              →
                            </span>
                          </a>
                        ) : (
                          <span className="mt-4 text-sm font-medium text-ink-muted/90">
                            Case study / link on request
                          </span>
                        )}
                      </div>
                    </article>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
