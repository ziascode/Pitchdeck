const hostinger =
  "https://palevioletred-quetzal-629835.hostingersite.com/wp-content/uploads/2026/03";

export type Project = {
  slug: string;
  title: string;
  description: string;
  href?: string;
  accent: string;
  /** Remote URL or path under `public/` e.g. `/screenshots/foo.png` */
  screenshot: string;
};

export const projects: Project[] = [
  {
    slug: "penny-appeal-canada",
    title: "Penny Appeal Canada",
    description: "Web design & development for national nonprofit presence.",
    href: "https://pennyappeal.ca",
    accent: "from-teal-600/30 to-cyan-500/20",
    screenshot: `${hostinger}/Screenshot-2026-03-29-at-1.58.09-AM-scaled.png`,
  },
  {
    slug: "confirmed",
    title: "Confirmed",
    description: "Web design & development—clear positioning and conversion paths.",
    href: "https://confirmedc.com",
    accent: "from-slate-600/30 to-blue-500/20",
    screenshot: `${hostinger}/Screenshot-2026-03-29-at-2.00.42-AM-scaled.png`,
  },
  {
    slug: "infinite-home-comfort",
    title: "Infinite Home Comfort",
    description: "Web design & development for home services.",
    href: "https://infinitehomecomfort.com/",
    accent: "from-sky-600/30 to-indigo-500/20",
    screenshot: `${hostinger}/Screenshot-2026-03-29-at-2.00.00-AM.png`,
  },
  {
    slug: "instaderm-md",
    title: "InstaDerm MD Clinics",
    description: "Web design & development for clinic brand and booking clarity.",
    href: "https://instadermmdclinics.com/",
    accent: "from-rose-400/25 to-violet-500/20",
    screenshot: `${hostinger}/Screenshot-2026-03-29-at-2.00.27-AM.png`,
  },
  {
    slug: "penny-appeal-usa",
    title: "Penny Appeal USA",
    description: "Ramadan campaign webpage—timely, focused, mobile-first.",
    accent: "from-emerald-600/25 to-teal-500/20",
    screenshot: `${hostinger}/Screenshot-2026-03-29-at-1.59.12-AM-scaled.png`,
  },
  {
    slug: "autogive",
    title: "Autogive",
    description:
      "Marketing & platform—raised $1M in the first month. Charity automation, simplified.",
    accent: "from-amber-500/25 to-orange-600/20",
    screenshot: `${hostinger}/Screenshot-2026-03-29-at-2.01.31-AM-scaled.png`,
  },
];
