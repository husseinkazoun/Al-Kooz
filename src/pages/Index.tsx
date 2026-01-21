import { Layout } from "@/components/layout/Layout";
import { Hero } from "@/components/home/Hero";
import { ResearchPillars } from "@/components/home/ResearchPillars";
import { FeaturedResearch } from "@/components/home/FeaturedResearch";
import { MissionStatement } from "@/components/home/MissionStatement";

const Index = () => {
  return (
    <Layout>
      <Hero />
      <ResearchPillars />
      <FeaturedResearch />
      <MissionStatement />
    </Layout>
  );
};

export default Index;
