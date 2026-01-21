import { BookOpen } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";

const philosophyResearch = [
  {
    title: "The Land and the Idea: Cultivation as Heritage",
    date: "January 2026",
    excerpt: "Understanding how agriculture and culture define our collective wealth and identity.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  },
  {
    title: "Existential Foundations of Regional Identity",
    date: "December 2025",
    excerpt: "Exploring the philosophical roots that shape collective consciousness and community bonds.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80",
  },
  {
    title: "Ethics of Inheritance: Responsibility Across Generations",
    date: "November 2025",
    excerpt: "Examining our moral obligations to preserve and activate cultural legacies.",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80",
  },
];

const focusAreas = [
  "Conceptual Foundations",
  "Ethical Frameworks",
  "Existential Philosophy",
  "Identity & Land",
  "Cultural Epistemology",
  "Generational Responsibility",
  "Critical Theory",
  "Phenomenology of Place",
  "Heritage Ethics",
];

const Philosophy = () => {
  return (
    <ResearchPageLayout
      icon={BookOpen}
      title="Philosophy"
      subtitle="Research Category"
      description="Investigating the conceptual, ethical, and existential foundations that shape our societies and their critical relation to land, identity, and the future."
      iconColor="text-sand"
      research={philosophyResearch}
      focusAreas={focusAreas}
    />
  );
};

export default Philosophy;
