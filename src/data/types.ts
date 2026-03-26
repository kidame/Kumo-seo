// ═══ KUMO — Shared Types ═══

// ── Navigation ──
export interface NavLink {
  label: string;
  href: string;
  title?: string;
  class?: string;
}

export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavDropdown {
  label: string;
  href: string;
  title?: string;
  items: NavDropdownItem[];
}

export type NavEntry = NavLink | NavDropdown;

export function isNavDropdown(entry: NavEntry): entry is NavDropdown {
  return 'items' in entry;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

// ── Components ──
export interface MetricItem {
  valueHtml: string;
  label: string;
}

export interface ReassuranceItem {
  icon: string;
  text: string;
}

export interface MethodStep {
  number: string;
  kanjiHtml: string;
  title: string;
  description: string;
}

export interface DiffItem {
  icon: string;
  text: string;
}

export interface DiffColumn {
  heading: string;
  items: DiffItem[];
}

export interface CaseStudyMetric {
  valueHtml: string;
  label: string;
  detail: string;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export interface ServiceData {
  number: string;
  title: string;
  description: string;
  details?: string[];
  priceHtml: string;
  priceLabel: string;
  priceNote: string;
  ctaText: string;
  ctaHref: string;
}

export interface ZonesColumnData {
  sectionLabel: string;
  heading: string;
  descriptionHtml: string;
}

export interface ZonesData {
  clients: ZonesColumnData;
  zones: ZonesColumnData;
}

export interface FactItem {
  key: string;
  value: string;
}

export interface BreadcrumbEntry {
  name: string;
  url: string;
}

export interface HeroData {
  tagline: string;
  title: string;
  subtitle: string;
  ctaPrimary?: { text: string; href: string };
  ctaSecondary?: { text: string; href: string };
  showScrollIndicator?: boolean;
}

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  breadcrumbs?: BreadcrumbEntry[];
  hero?: HeroData;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}
