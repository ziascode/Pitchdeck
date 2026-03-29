import { Reveal } from "@/components/portfolio/Reveal";
import {
  caseStudiesFooterCta,
  caseStudiesMeta,
  caseStudyAutogive,
  caseStudyPennyAppeal,
  whatThisMeans,
} from "@/data/pitch";

function CaseBlock({
  headline,
  intro,
  challenge,
  approach,
  result,
  insight,
  closing,
}: {
  headline: string;
  intro: string;
  challenge: readonly string[];
  approach: readonly { title: string; body: string }[];
  result: { label: string; metrics: string };
  insight: string;
  closing: string;
}) {
  return (
    <article className="border-t border-ink/10 pt-14 first:border-t-0 first:pt-0">
      <h3 className="font-serif text-2xl font-semibold tracking-[-0.015em] text-ink sm:text-3xl">
        {headline}
      </h3>
      <p className="pitch-p mt-4 max-w-3xl text-ink-muted">{intro}</p>
      <div className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#037BB5]">
          Challenge
        </p>
        <ul className="mt-3 max-w-3xl space-y-2">
          {challenge.map((c) => (
            <li key={c} className="flex gap-2 pitch-p text-ink-muted">
              <span className="text-[#037BB5]" aria-hidden>
                —
              </span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8">
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#037BB5]">
          Approach
        </p>
        <ol className="mt-4 space-y-6">
          {approach.map((a, i) => (
            <li key={a.title} className="flex gap-4">
              <span className="font-serif text-lg font-medium tabular-nums tracking-[-0.015em] text-ink/45">
                {i + 1}.
              </span>
              <div>
                <h4 className="font-serif text-lg font-semibold tracking-[-0.015em] text-ink">
                  {a.title}
                </h4>
                <p className="pitch-p mt-1 text-ink-muted">{a.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-10 rounded-[24px] border-2 border-[#037BB5]/25 bg-white/80 px-6 py-5">
        <p className="text-sm font-semibold uppercase tracking-[0.1em] text-[#037BB5]">
          {result.label}
        </p>
        <p className="pitch-p mt-2 text-ink">{result.metrics}</p>
      </div>
      <p className="pitch-p mt-8 max-w-3xl border-l-2 border-[#037BB5]/35 pl-5 text-ink-muted">
        <span className="font-semibold text-ink">Insight: </span>
        {insight}
      </p>
      <p className="pitch-p mt-6 text-ink-muted">{closing}</p>
    </article>
  );
}

export function CaseStudies() {
  return (
    <section
      id={caseStudiesMeta.id}
      className="bg-white px-4 pb-4 max-md:px-3 max-md:pb-3"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="relative overflow-hidden rounded-[32px] bg-[#F4E1E1] px-6 py-16 sm:px-12 sm:py-24 max-md:rounded-[20px]">
          <div
            className="noise-overlay pointer-events-none absolute inset-0 opacity-[0.04]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-6xl">
            <Reveal>
              <p className="font-semibold uppercase tracking-[0.1em] text-[#037BB5] max-md:text-[14px]">
                {caseStudiesMeta.title}
              </p>
              <h2 className="mt-3 max-w-2xl font-serif text-3xl font-semibold tracking-[-0.015em] text-ink sm:text-4xl sm:leading-[1.1]">
                {caseStudiesMeta.headline}
              </h2>
            </Reveal>

            <div className="mt-16 space-y-20">
              <Reveal delay={0.05}>
                <CaseBlock
                  headline={caseStudyAutogive.headline}
                  intro={caseStudyAutogive.intro}
                  challenge={caseStudyAutogive.challenge}
                  approach={caseStudyAutogive.approach}
                  result={caseStudyAutogive.result}
                  insight={caseStudyAutogive.insight}
                  closing={caseStudyAutogive.closing}
                />
              </Reveal>
              <Reveal delay={0.08}>
                <CaseBlock
                  headline={caseStudyPennyAppeal.headline}
                  intro={caseStudyPennyAppeal.intro}
                  challenge={caseStudyPennyAppeal.challenge}
                  approach={caseStudyPennyAppeal.approach}
                  result={caseStudyPennyAppeal.result}
                  insight={caseStudyPennyAppeal.insight}
                  closing={caseStudyPennyAppeal.closing}
                />
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <div className="mt-20 rounded-[24px] border-2 border-white bg-white/85 p-8 sm:p-10">
                <h3 className="font-serif text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
                  {whatThisMeans.title}
                </h3>
                <p className="pitch-p mt-4 max-w-3xl text-ink-muted">
                  {whatThisMeans.body}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <p className="mt-14 text-center font-serif text-2xl font-semibold tracking-[-0.015em] text-ink sm:text-3xl">
                <a
                  href={caseStudiesFooterCta.href}
                  className="text-accent underline-offset-[6px] transition hover:text-accent-hover hover:underline"
                >
                  {caseStudiesFooterCta.line}
                </a>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
