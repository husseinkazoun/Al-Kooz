import type { MethodologyField, TaxonomyCategory } from "@/types/content";

/**
 * Database methodology — derived from Guidelines_DatabaseSystem.pdf
 * and Reference Codes_Research Phase 1_AlKooz.pdf (Google Drive, root).
 */

export const databaseFields: MethodologyField[] = [
  {
    id: "ref-code",
    name: { en: "Reference Code", ar: "الرمز المرجعي" },
    description: {
      en: "Unique identifier based on the reference code taxonomy, linking each entry to its thematic category.",
      ar: "معرّف فريد يستند إلى نظام التصنيف المرجعي، يربط كل إدخال بفئته الموضوعية.",
    },
  },
  {
    id: "date",
    name: { en: "Date", ar: "التاريخ" },
    description: {
      en: "Formatted as yyyy-mm-dd. Uses '?' for uncertain dates and ranges for approximate periods.",
      ar: "بصيغة yyyy-mm-dd. يستخدم '?' للتواريخ غير المؤكدة والنطاقات للفترات التقريبية.",
    },
  },
  {
    id: "location",
    name: { en: "Location", ar: "الموقع" },
    description: {
      en: "General area and specific locations mentioned in the source material.",
      ar: "المنطقة العامة والمواقع المحددة المذكورة في المادة المصدرية.",
    },
  },
  {
    id: "category",
    name: { en: "Category", ar: "الفئة" },
    description: {
      en: "Broad thematic classification: political, economic, sociocultural, agricultural, or cross-domain.",
      ar: "التصنيف الموضوعي العام: سياسي، اقتصادي، اجتماعي-ثقافي، زراعي، أو متعدد المجالات.",
    },
  },
  {
    id: "title",
    name: { en: "Title", ar: "العنوان" },
    description: {
      en: "Headline describing the historical event or entry.",
      ar: "عنوان يصف الحدث التاريخي أو الإدخال.",
    },
  },
  {
    id: "reference",
    name: { en: "Reference (Chicago)", ar: "المرجع (شيكاغو)" },
    description: {
      en: "Full Chicago-style citation of the academic source.",
      ar: "الاقتباس الكامل بأسلوب شيكاغو للمصدر الأكاديمي.",
    },
  },
  {
    id: "country",
    name: { en: "Country", ar: "البلد" },
    description: {
      en: "Currently focused on Lebanon, designed for future geographic expansion.",
      ar: "يركز حالياً على لبنان، مصمم للتوسع الجغرافي مستقبلاً.",
    },
  },
  {
    id: "information",
    name: { en: "Information", ar: "المعلومات" },
    description: {
      en: "Detailed paraphrased content extracted from the source: facts, descriptions, and historical context.",
      ar: "محتوى مفصّل مُعاد صياغته ومستخرج من المصدر: حقائق، أوصاف، وسياق تاريخي.",
    },
  },
  {
    id: "keywords",
    name: { en: "Keywords", ar: "الكلمات المفتاحية" },
    description: {
      en: "Searchable tags associated with the entry for cross-referencing.",
      ar: "علامات قابلة للبحث مرتبطة بالإدخال للإحالة المتبادلة.",
    },
  },
  {
    id: "researcher",
    name: { en: "Researcher", ar: "الباحث" },
    description: {
      en: "Name of the researcher who created the database entry.",
      ar: "اسم الباحث الذي أنشأ إدخال قاعدة البيانات.",
    },
  },
];

export const taxonomyCategories: TaxonomyCategory[] = [
  // Agriculture and Environment
  {
    code: "AG01",
    label: { en: "Agri-environmental", ar: "زراعي-بيئي" },
    domain: "agriculture",
    pillar: "agriculture-environment",
  },
  {
    code: "AP02",
    label: { en: "Agri-political", ar: "زراعي-سياسي" },
    domain: "agriculture",
    pillar: "agriculture-environment",
  },
  {
    code: "AS03",
    label: { en: "Agri-social", ar: "زراعي-اجتماعي" },
    domain: "agriculture",
    pillar: "agriculture-environment",
  },
  {
    code: "AE04",
    label: { en: "Agri-economic", ar: "زراعي-اقتصادي" },
    domain: "agriculture",
    pillar: "agriculture-environment",
  },
  // Politics
  {
    code: "P02",
    label: { en: "Political", ar: "سياسي" },
    domain: "politics",
    pillar: "strategy-security",
  },
  {
    code: "PA01",
    label: { en: "Pol-agricultural", ar: "سياسي-زراعي" },
    domain: "politics",
    pillar: "strategy-security",
  },
  {
    code: "PS03",
    label: { en: "Pol-sociocultural", ar: "سياسي-اجتماعي ثقافي" },
    domain: "politics",
    pillar: "strategy-security",
  },
  {
    code: "PE04",
    label: { en: "Pol-economic", ar: "سياسي-اقتصادي" },
    domain: "politics",
    pillar: "strategy-security",
  },
  {
    code: "PR05",
    label: { en: "Pol-religious", ar: "سياسي-ديني" },
    domain: "politics",
    pillar: "strategy-security",
  },
  // Socio-culture
  {
    code: "SC03",
    label: { en: "Socio-cultural", ar: "اجتماعي-ثقافي" },
    domain: "socioculture",
    pillar: "philosophy",
  },
  {
    code: "SP02",
    label: { en: "Socio-political", ar: "اجتماعي-سياسي" },
    domain: "socioculture",
    pillar: "philosophy",
  },
  {
    code: "SE04",
    label: { en: "Socio-economic", ar: "اجتماعي-اقتصادي" },
    domain: "socioculture",
    pillar: "philosophy",
  },
  {
    code: "SR05",
    label: { en: "Socio-religious", ar: "اجتماعي-ديني" },
    domain: "socioculture",
    pillar: "philosophy",
  },
];

export const getTaxonomyByPillar = (pillar: string): TaxonomyCategory[] =>
  taxonomyCategories.filter((c) => c.pillar === pillar);
