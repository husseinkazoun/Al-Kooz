import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { Leaf } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getTaxonomyByPillar } from "@/data/methodology";
import agriculturePattern from "@/assets/agriculture-pattern.png";

const categories = getTaxonomyByPillar("agriculture-environment");

const AgricultureEnvironment = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";

  return (
    <Layout>
      {/* Hero Section - Orange Theme */}
      <section className="relative py-20 md:py-28 overflow-hidden" style={{ background: 'linear-gradient(135deg, hsl(20 85% 50% / 0.97), hsl(15 90% 42% / 0.95))' }}>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `url(${agriculturePattern})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
          }}
        />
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

      {/* Research Themes */}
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
              {t("researchPage.researchThemes")}
            </span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("researchPage.themesDescription")}
            </p>
          </motion.div>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat, index) => (
              <motion.span
                key={cat.code}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="px-4 py-2 text-foreground text-sm border transition-colors"
                style={{
                  background: 'hsl(35 60% 94%)',
                  borderColor: 'hsl(30 30% 85%)',
                }}
              >
                <span className="font-mono text-xs text-muted-foreground mr-2">{cat.code}</span>
                {cat.label[lang]}
              </motion.span>
            ))}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8 max-w-xl mx-auto italic">
            {t("researchPage.pillarNote")}
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default AgricultureEnvironment;
