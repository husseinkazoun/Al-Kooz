import type { ResearchItem } from "@/types/content";

/**
 * Research proposals — Phase 1.
 *
 * Source: "Al Kooz Proposals - Hassan.docx" (July 2025, Google Drive).
 * Content below is derived directly from the proposal text.
 * Status: research proposals (not published papers).
 */
export const researchItems: ResearchItem[] = [
  {
    id: "class-structures",
    slug: "class-structures",
    title: {
      en: "Class Structures in the Late 19th and Early 20th Century",
      ar: "البنى الطبقية في أواخر القرن التاسع عشر وأوائل القرن العشرين",
    },
    language: "en",
    author: "Hassan Hussein",
    status: "proposal",
    summary: {
      en: "This research project investigates the class structure in Lebanon during the late 19th and early 20th centuries, focusing on the transformation of rural societies in regions such as Jabal 'Amil and Mount Lebanon. It explores how feudal landholding systems shaped social hierarchies, particularly through the relationship between landlords and agricultural laborers, farmers, and peasants. The study also examines patterns of emigration from Mount Lebanon to the Americas as a strategy for economic and social mobility.",
      ar: "",
    },
    body: {
      en: "This research project investigates the class structure in Lebanon during the late 19th and early 20th centuries, focusing on the transformation of rural societies in regions such as Jabal 'Amil and Mount Lebanon. It explores how feudal landholding systems shaped social hierarchies and relations, particularly through the relationship between landlords and sectioned agricultural laborers, farmers, and peasants. The study also examines patterns of emigration from Mount Lebanon to the Americas as a strategy for economic and social mobility, tracing how returnee migrants challenged or reinforced existing class dynamics by aspiring to rise from the rank of peasant to the emerging middle class. By analyzing archival records, oral histories, and published literature, this project aims to shed light on the intersection of class, land, labor, and migration in shaping modern Lebanese society. It contributes to broader debates on how class mobility was imagined and enacted in colonial and post-feudal contexts, and why understanding these shifts remains vital for unpacking current socio-economic inequalities in Lebanon.",
      ar: "",
    },
    themes: ["class", "feudalism", "emigration", "Mount Lebanon", "Jabal Amil"],
    sourceBasis: "Al Kooz Proposals - Hassan.docx (July 2025)",
    citations: [
      "Al-Khatib, Tala Faissal. Land Tenure and Farming Systems Changes in the Jabal Amel Region of South Lebanon. Master's thesis, American University of Beirut, 2013.",
      "Khater, Akram Fouad. Inventing Home: Emigration, Gender, and the Middle Class in Lebanon, 1870–1920. University of California Press, 2001.",
    ],
    featured: true,
    pillarLinks: ["philosophy", "strategy-security"],
  },
  {
    id: "social-movements",
    slug: "social-movements",
    title: {
      en: "Social Movements of Peasants and Laborers",
      ar: "الحركات الاجتماعية للفلاحين والعمال",
    },
    language: "en",
    author: "Hassan Hussein",
    status: "proposal",
    summary: {
      en: "This project explores the history of peasant and labor social movements in Lebanon, focusing on the late Ottoman and early Mandate periods through to the mid-20th century. It centers on the rise of political consciousness among rural peasants and urban laborers who organized protests, formed unions, led strikes, and in many cases paid with their lives.",
      ar: "",
    },
    body: {
      en: "This project explores the history of peasant and labor social movements in Lebanon, focusing on the late Ottoman and early Mandate periods through to the mid-20th century. It centers on the rise of political consciousness among rural peasants and urban laborers, who, in the face of exploitation, inequality, and state neglect, organized protests, formed unions, led strikes, and, in many cases, paid with their lives. These were not isolated acts of dissent, but rather part of a broader struggle against feudal control, capitalist expansion, and colonial and postcolonial repression. The project seeks to recover the voices and agency of these often-erased actors in Lebanese history by tracing their mobilizations, demands, and sacrifices. Through archival research and possibly oral histories, the study aims to contribute to a more grounded understanding of popular resistance in Lebanon—not only as a national political narrative, but as a lived and organized struggle from below. This history remains critical today as Lebanon continues to grapple with socio-economic injustice and the legacy of state violence against working-class communities.",
      ar: "",
    },
    themes: ["labor", "peasants", "resistance", "unions", "colonialism"],
    sourceBasis: "Al Kooz Proposals - Hassan.docx (July 2025)",
    citations: [
      "Abisaab, Malek Hassan. \"'Unruly' Factory Women in Lebanon: Contesting French Colonialism and the National State, 1940–1946.\" Journal of Women's History 16, no. 3 (2004): 55–82.",
    ],
    featured: true,
    pillarLinks: ["strategy-security", "philosophy"],
  },
  {
    id: "stories-from-war",
    slug: "stories-from-war",
    title: {
      en: "Stories from the Past: From Those Who Lived Under War",
      ar: "قصص من الماضي: ممن عاشوا تحت الحرب",
    },
    language: "en",
    author: "Hassan Hussein",
    status: "proposal",
    summary: {
      en: "This research seeks to uncover and document the stories of ordinary people who lived through war, starting with the Great Famine during World War I in Beirut and Mount Lebanon. It focuses on how hunger was felt, heard, and survived—not through numbers or official records, but through the voices of those who endured it.",
      ar: "",
    },
    body: {
      en: "This research seeks to uncover and document the stories of ordinary people who lived through war, starting with the Great Famine during World War I in Beirut and Mount Lebanon. It focuses on how hunger was felt, heard, and survived—not through numbers or official records, but through the voices of those who cried out in pain, who were forced to eat poisonous flour, who watched their neighbors grow silent as solidarity gave way to fear and survival. These are stories that rarely make it into history books but tell us so much about how people endure violence, neglect, and abandonment. By listening to these accounts, the paper hopes to understand how war changes not only politics, but everyday life and human relationships. While the focus begins with the famine, the research will also look for patterns in other wars and crises in Lebanon's history, asking how communities experience—and sometimes lose—their sense of self and connection under pressure. These stories from below can challenge how we think about war, power, and memory, and why it matters to keep them alive.",
      ar: "",
    },
    themes: ["war", "famine", "WWI", "oral history", "Beirut", "Mount Lebanon"],
    sourceBasis: "Al Kooz Proposals - Hassan.docx (July 2025)",
    citations: [
      "Tanielian, Melanie. The War of Famine: Everyday Life in Wartime Beirut and Mount Lebanon (1914–1918). PhD diss., University of California, Berkeley, 2012.",
    ],
    featured: true,
    pillarLinks: ["philosophy"],
  },
];

export const getFeaturedResearch = (): ResearchItem[] =>
  researchItems.filter((r) => r.featured);
