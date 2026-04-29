import { BookOpen } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";
import { getTaxonomyByPillar } from "@/data/methodology";

const categories = getTaxonomyByPillar("philosophy");

const Philosophy = () => (
  <ResearchPageLayout
    icon={BookOpen}
    titleKey="philosophy.title"
    descriptionKey="philosophy.description"
    categories={categories}
  />
);

export default Philosophy;
