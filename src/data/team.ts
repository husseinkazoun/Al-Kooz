import type { TeamMember } from "@/types/content";

/**
 * Team members — derived from researcher attribution in database files
 * and proposal authorship in the Google Drive.
 *
 * Profiles are minimal and factual per editorial guidelines.
 */
export const teamMembers: TeamMember[] = [
  {
    id: "hassan-hussein",
    name: { en: "Hassan Hussein", ar: "حسن حسين" },
    role: { en: "Researcher", ar: "باحث" },
    researchFocus: {
      en: "Class structures, labor movements, and wartime social history in Lebanon",
      ar: "البنى الطبقية، الحركات العمالية، والتاريخ الاجتماعي في زمن الحرب في لبنان",
    },
    languages: ["Arabic", "English"],
    status: "active",
  },
  {
    id: "tia-el-amin",
    name: { en: "Tia El Amin", ar: "تيا الأمين" },
    role: { en: "Researcher", ar: "باحثة" },
    researchFocus: {
      en: "Cultural history, printing and press history, and archival research",
      ar: "التاريخ الثقافي، تاريخ الطباعة والصحافة، والبحث الأرشيفي",
    },
    languages: ["Arabic", "English"],
    status: "active",
  },
  {
    id: "yara-mroueh",
    name: { en: "Yara N. Mroueh", ar: "يارا ن. مروة" },
    role: { en: "Researcher", ar: "باحثة" },
    researchFocus: {
      en: "Regional resistance movements, Palestine–Lebanon historical ties, and missionary influence",
      ar: "حركات المقاومة الإقليمية، الروابط التاريخية بين فلسطين ولبنان، وتأثير الإرساليات",
    },
    languages: ["Arabic", "English"],
    status: "active",
  },
  {
    id: "karen-murad",
    name: { en: "Karen M. Murad", ar: "كارن م. مراد" },
    role: { en: "Founding Researcher", ar: "باحثة مؤسسة" },
    researchFocus: {
      en: "Database methodology, reference taxonomy design, and Lebanese political-religious history",
      ar: "منهجية قواعد البيانات، تصميم التصنيف المرجعي، والتاريخ السياسي-الديني اللبناني",
    },
    languages: ["Arabic", "English"],
    status: "founding",
  },
];
