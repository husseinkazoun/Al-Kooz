import { Leaf } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";

const agricultureResearch = [
  { titleKey: "agricultureEnvironment.research1.title", dateKey: "agricultureEnvironment.research1.date", excerptKey: "agricultureEnvironment.research1.excerpt", image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80" },
  { titleKey: "agricultureEnvironment.research2.title", dateKey: "agricultureEnvironment.research2.date", excerptKey: "agricultureEnvironment.research2.excerpt", image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80" },
  { titleKey: "agricultureEnvironment.research3.title", dateKey: "agricultureEnvironment.research3.date", excerptKey: "agricultureEnvironment.research3.excerpt", image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80" },
];

const focusAreaKeys = [
  "agricultureEnvironment.focusAreas.ecologicalResilience", "agricultureEnvironment.focusAreas.politicalEconomyLand", "agricultureEnvironment.focusAreas.sustainableCultivation",
  "agricultureEnvironment.focusAreas.waterManagement", "agricultureEnvironment.focusAreas.indigenousKnowledge", "agricultureEnvironment.focusAreas.climateAdaptation",
  "agricultureEnvironment.focusAreas.foodSovereignty", "agricultureEnvironment.focusAreas.biodiversityConservation", "agricultureEnvironment.focusAreas.ruralDevelopment",
];

const AgricultureEnvironment = () => (
  <ResearchPageLayout icon={Leaf} titleKey="agricultureEnvironment.title" descriptionKey="agricultureEnvironment.description" iconColor="text-sage" research={agricultureResearch} focusAreaKeys={focusAreaKeys} />
);

export default AgricultureEnvironment;
