import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Leaf, Calendar } from "lucide-react";
import { useTranslation } from "react-i18next";
import agriculturePattern from "@/assets/agriculture-pattern.png";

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

const AgricultureEnvironment = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section - Orange Theme */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(20 85% 50% / 0.97), hsl(15 90% 42% / 0.95))' }}>
        {/* Pattern background */}
        <div 
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${agriculturePattern})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
          }}
        />
        
        {/* Accent shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px]" style={{ background: 'hsl(40 90% 55% / 0.2)' }} />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full blur-[120px]" style={{ background: 'hsl(40 100% 97% / 0.1)' }} />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: 'hsl(40 90% 55% / 0.2)' }}>
              <Leaf className="w-8 h-8" style={{ color: 'hsl(40 90% 55%)' }} />
            </div>
            <span className="text-xs tracking-widest uppercase" style={{ color: 'hsl(40 100% 97% / 0.7)' }}>
              {t("researchPage.researchCategory")}
            </span>
            <h1 className="heading-display mt-4 mb-6" style={{ color: 'hsl(40 100% 97%)' }}>
              {t("agricultureEnvironment.title")}
            </h1>
            <div className="w-16 h-0.5 mx-auto my-6" style={{ background: 'hsl(40 90% 55%)' }} />
            <p className="text-body-large max-w-2xl mx-auto" style={{ color: 'hsl(40 100% 97% / 0.85)' }}>
              {t("agricultureEnvironment.description")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Focus Areas - Orange accented */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-sm" style={{ color: 'hsl(20 85% 50%)', border: '1px solid hsl(20 85% 50% / 0.3)' }}>
              {t("researchPage.focusAreas")}
            </span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("researchPage.focusAreasDescription")}
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {focusAreaKeys.map((areaKey, index) => (
              <motion.span
                key={areaKey}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="px-4 py-2 text-foreground text-sm border transition-colors hover:text-white"
                style={{ 
                  background: 'hsl(35 60% 94%)', 
                  borderColor: 'hsl(30 30% 85%)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'hsl(20 85% 50%)';
                  e.currentTarget.style.borderColor = 'hsl(20 85% 50%)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'hsl(35 60% 94%)';
                  e.currentTarget.style.borderColor = 'hsl(30 30% 85%)';
                }}
              >
                {t(areaKey)}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Research Papers - Orange themed cards */}
      <section className="py-16" style={{ background: 'hsl(35 60% 94%)' }}>
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-sm" style={{ color: 'hsl(20 85% 50%)', border: '1px solid hsl(20 85% 50% / 0.3)' }}>
              {t("researchPage.latestResearch")}
            </span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("researchPage.latestResearchDescription")}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-0 border-t" style={{ borderColor: 'hsl(30 30% 85%)' }}>
            {agricultureResearch.map((item, index) => (
              <motion.article
                key={item.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer bg-card border-b p-6 transition-all duration-300 hover:shadow-md"
                style={{ borderColor: 'hsl(30 30% 85%)' }}
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-40 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={t(item.titleKey)}
                      className="w-full h-28 md:h-full object-cover rounded-lg"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
                      <Calendar size={12} />
                      <span>{t(item.dateKey)}</span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-foreground transition-colors mb-2 group-hover:text-[hsl(20_85%_50%)]">
                      {t(item.titleKey)}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {t(item.excerptKey)}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AgricultureEnvironment;
