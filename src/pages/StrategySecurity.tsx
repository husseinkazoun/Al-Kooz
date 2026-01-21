import { Shield } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";

const strategyResearch = [
  {
    title: "Power Structures and Regional Transformation",
    date: "November 2025",
    excerpt: "Analyzing the shifting dynamics of power distribution in our contemporary era.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
  {
    title: "Infrastructure as Heritage: Strategic Dimensions",
    date: "October 2025",
    excerpt: "Understanding how infrastructure shapes regional development and community resilience.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Conflict Resolution and Community Autonomy",
    date: "September 2025",
    excerpt: "Exploring pathways to stability through localized governance and heritage preservation.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
  },
];

const focusAreas = [
  "Power Distribution",
  "Regional Infrastructure",
  "Conflict Dynamics",
  "Heritage Security",
  "Community Autonomy",
  "Strategic Resources",
  "Governance Models",
  "Regional Stability",
  "Transformation Pathways",
];

const StrategySecurity = () => {
  return (
    <ResearchPageLayout
      icon={Shield}
      title="Strategy & Security"
      subtitle="Research Category"
      description="Addressing power, infrastructure, conflict, and the strategic dimensions of heritage and regional transformation."
      iconColor="text-terracotta"
      research={strategyResearch}
      focusAreas={focusAreas}
    />
  );
};

export default StrategySecurity;
