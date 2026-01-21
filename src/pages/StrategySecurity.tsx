import { Shield } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";

const strategyResearch = [
  { titleKey: "strategySecurity.research1.title", dateKey: "strategySecurity.research1.date", excerptKey: "strategySecurity.research1.excerpt", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" },
  { titleKey: "strategySecurity.research2.title", dateKey: "strategySecurity.research2.date", excerptKey: "strategySecurity.research2.excerpt", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80" },
  { titleKey: "strategySecurity.research3.title", dateKey: "strategySecurity.research3.date", excerptKey: "strategySecurity.research3.excerpt", image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80" },
];

const focusAreaKeys = [
  "strategySecurity.focusAreas.powerDistribution", "strategySecurity.focusAreas.regionalInfrastructure", "strategySecurity.focusAreas.conflictDynamics",
  "strategySecurity.focusAreas.heritageSecurity", "strategySecurity.focusAreas.communityAutonomy", "strategySecurity.focusAreas.strategicResources",
  "strategySecurity.focusAreas.governanceModels", "strategySecurity.focusAreas.regionalStability", "strategySecurity.focusAreas.transformationPathways",
];

const StrategySecurity = () => (
  <ResearchPageLayout icon={Shield} titleKey="strategySecurity.title" descriptionKey="strategySecurity.description" iconColor="text-terracotta" research={strategyResearch} focusAreaKeys={focusAreaKeys} />
);

export default StrategySecurity;
