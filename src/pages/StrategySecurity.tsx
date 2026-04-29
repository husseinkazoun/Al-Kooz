import { Shield } from "lucide-react";
import { ResearchPageLayout } from "@/components/research/ResearchPageLayout";
import { getTaxonomyByPillar } from "@/data/methodology";

const categories = getTaxonomyByPillar("strategy-security");

const StrategySecurity = () => (
  <ResearchPageLayout
    icon={Shield}
    titleKey="strategySecurity.title"
    descriptionKey="strategySecurity.description"
    categories={categories}
  />
);

export default StrategySecurity;
