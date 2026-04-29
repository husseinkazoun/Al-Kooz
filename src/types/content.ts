export interface BilingualText {
  en: string;
  ar: string;
}

export interface ResearchItem {
  id: string;
  slug: string;
  title: BilingualText;
  language: "en" | "ar" | "bilingual";
  author: string;
  status: "published" | "proposal" | "coming_soon" | "internal";
  summary: BilingualText;
  body: BilingualText;
  themes: string[];
  sourceBasis: string;
  citations: string[];
  featured: boolean;
  pillarLinks?: string[];
}

export interface TeamMember {
  id: string;
  name: BilingualText;
  role: BilingualText;
  researchFocus: BilingualText;
  languages: string[];
  status: "active" | "founding";
}

export interface MethodologyField {
  id: string;
  name: BilingualText;
  description: BilingualText;
}

export interface TaxonomyCategory {
  code: string;
  label: BilingualText;
  domain: "agriculture" | "politics" | "socioculture";
  pillar: "agriculture-environment" | "strategy-security" | "philosophy";
}

export interface SourceItem {
  id: string;
  title: string;
  author: string;
  year: string;
  type: "book" | "article" | "dissertation";
  citation: string;
  category: "primary" | "secondary";
  publicSafe: boolean;
}
