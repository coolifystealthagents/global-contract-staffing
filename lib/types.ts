export type Service = { slug: string; name: string; short: string; tasks: string[] };
export type InlineRun = { text: string; href?: string };
export type GuideBlock =
  | { kind: 'h2'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'p'; runs: InlineRun[] }
  | { kind: 'quote'; text: string }
  | { kind: 'list'; items: InlineRun[][] };
export type GuideBanner = {
  placement: 'top' | 'middle' | 'bottom';
  eyebrow: string;
  heading: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
};
export type GuideSidebarCta = {
  eyebrow: string;
  heading: string;
  body: string;
  buttonLabel: string;
  buttonHref: string;
};
export type GuideData = {
  blocks: GuideBlock[];
  banners: GuideBanner[];
  sidebarCta: GuideSidebarCta;
};
export type BlogPost = {
  slug: string; title: string; description: string; category: string; publishedAt: string; readTime: string; thumbnail?: string;
  sections?: { heading: string; paragraphs: string[] }[];
  faq?: { q: string; a: string }[];
  internalService?: string; internalSibling?: string; source?: { label: string; url: string };
  guide?: GuideData;
};
export type ResearchPost = { slug: string; title: string; summary: string; cluster: string; publishedAt: string; finding: string; thumbnail?: string; sections?: { heading: string; paragraphs: string[] }[]; sources: { label: string; url: string }[] };
export type SiteConfig = {
  name: string; domain: string; siteId: string; niche: string; audience: string; design: string;
  eyebrow: string; hero: string; heroAccent: string; heroBody: string; manifesto: string;
  primary: string; secondary: string; accent: string; canvas: string; ink: string;
  displayFont: string; bodyFont: string; heroImage: string; heroAlt: string;
  services: Service[]; categories: string[]; principles: string[]; sources: { label: string; url: string }[];
};
