import { site } from "@/data/site";

export function Footer() {
  return (
    <footer id="contact" className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3">
      <div className="mx-auto max-w-[1440px]">
        <div className="overflow-hidden rounded-[32px] bg-[#181D1F] px-8 py-12 sm:px-12 sm:py-16 max-md:rounded-[20px]">
          <div className="mx-auto flex max-w-6xl flex-col gap-12 max-md:gap-8">
            <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.1em] text-white/60">
                  Contact
                </p>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-[-0.015em] text-white sm:text-4xl sm:leading-[1.1]">
                  Let&apos;s build something that performs.
                </h2>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-4 inline-block text-lg font-medium tracking-[0.02em] text-white underline-offset-4 transition hover:text-white/80 hover:underline"
                >
                  {site.email}
                </a>
              </div>
              <p className="pitch-p max-w-sm text-white/70">{site.description}</p>
            </div>
            <div className="flex flex-col gap-4 border-t border-white/15 pt-8 text-sm tracking-[0.02em] text-white/40 sm:flex-row sm:items-center sm:justify-between">
              <span>
                © {new Date().getFullYear()} {site.name}. All rights reserved.
              </span>
              <a
                href="#top"
                className="w-fit text-white/70 transition hover:text-white"
              >
                Back to top
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
