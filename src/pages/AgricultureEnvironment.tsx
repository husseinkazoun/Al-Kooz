import { Leaf } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";

const agricultureResearch = [
  {
    title: "Ecological Resilience in a Changing Region",
    date: "December 2025",
    excerpt: "Pathways to sustainable cultivation and environmental stewardship through traditional knowledge.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  },
  {
    title: "Water, Land, and Community: A Political Economy",
    date: "November 2025",
    excerpt: "Analyzing the intersection of resource management and social organization.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
  },
  {
    title: "Indigenous Farming Knowledge: Preservation & Revival",
    date: "October 2025",
    excerpt: "Documenting traditional agricultural practices and their modern applications.",
    image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&q=80",
  },
];

const focusAreas = [
  "Ecological Resilience",
  "Political Economy of Land",
  "Sustainable Cultivation",
  "Water Management",
  "Indigenous Knowledge",
  "Climate Adaptation",
  "Food Sovereignty",
  "Biodiversity Conservation",
  "Rural Development",
];

const AgricultureEnvironment = () => {
  return (
    <ResearchPageLayout
      icon={Leaf}
      title="Agriculture & Environment"
      subtitle="Research Category"
      description="Exploring our fundamental relationship with the land, the pathways to ecological resilience, and the political economy of cultivation and sustainability."
      iconColor="text-sage"
      research={agricultureResearch}
      focusAreas={focusAreas}
    />
  );
};

export default AgricultureEnvironment;
