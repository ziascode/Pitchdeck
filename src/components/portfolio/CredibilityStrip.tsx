import { Reveal } from "@/components/portfolio/Reveal";

export function CredibilityStrip() {
  return (
    <section className="border-t border-white/50 bg-white/45 py-16 backdrop-blur-sm sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <blockquote className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-2xl leading-snug tracking-tight text-ink sm:text-3xl">
              Autogive raised{" "}
              <span className="text-accent">$1 million</span> in its first month—
              pairing product narrative with a platform that automates giving.
            </p>
            <footer className="mt-6 text-sm text-ink-muted">
              Plus long-form sites and campaigns for nonprofits, clinics, and home
              services across North America.
            </footer>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
