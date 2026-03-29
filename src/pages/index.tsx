import Head from "next/head";
import { CaseStudies } from "@/components/portfolio/CaseStudies";
import { ClosingCTA } from "@/components/portfolio/ClosingCTA";
import { CoreValue } from "@/components/portfolio/CoreValue";
import { Footer } from "@/components/portfolio/Footer";
import { Header } from "@/components/portfolio/Header";
import { Hero } from "@/components/portfolio/Hero";
import { OurApproach } from "@/components/portfolio/OurApproach";
import { OutcomeSection } from "@/components/portfolio/OutcomeSection";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { ProjectMarquee } from "@/components/portfolio/ProjectMarquee";
import { ProvenAtScale } from "@/components/portfolio/ProvenAtScale";
import { WhatWeHelp } from "@/components/portfolio/WhatWeHelp";
import { site } from "@/data/site";

export default function Home() {
  return (
    <>
      <Head>
        <title>{`${site.name} — ${site.tagline}`}</title>
        <meta name="description" content={site.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <a href="#main-content" className="skip-nav">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <ProvenAtScale />
        {/* <CoreValue /> */}
        <WhatWeHelp />
        {/* <OurApproach /> */}
        {/* <OutcomeSection /> */}
        <ProjectMarquee />
        <ProjectGrid />
        <CaseStudies />
        <ClosingCTA />
      </main>
      <Footer />
    </>
  );
}
