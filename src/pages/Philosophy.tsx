import { BookOpen } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";

const philosophyResearch = [
  { titleKey: "philosophy.research1.title", dateKey: "philosophy.research1.date", excerptKey: "philosophy.research1.excerpt", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80" },
  { titleKey: "philosophy.research2.title", dateKey: "philosophy.research2.date", excerptKey: "philosophy.research2.excerpt", image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80" },
  { titleKey: "philosophy.research3.title", dateKey: "philosophy.research3.date", excerptKey: "philosophy.research3.excerpt", image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80" },
];

const focusAreaKeys = [
  "philosophy.focusAreas.conceptualFoundations", "philosophy.focusAreas.ethicalFrameworks", "philosophy.focusAreas.existentialPhilosophy",
  "philosophy.focusAreas.identityLand", "philosophy.focusAreas.culturalEpistemology", "philosophy.focusAreas.generationalResponsibility",
  "philosophy.focusAreas.criticalTheory", "philosophy.focusAreas.phenomenologyPlace", "philosophy.focusAreas.heritageEthics",
];

const Philosophy = () => (
  <ResearchPageLayout icon={BookOpen} titleKey="philosophy.title" descriptionKey="philosophy.description" iconColor="text-sand" research={philosophyResearch} focusAreaKeys={focusAreaKeys} />
);

export default Philosophy;
