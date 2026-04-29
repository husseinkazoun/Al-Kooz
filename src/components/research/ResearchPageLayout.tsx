import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { LucideIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { TaxonomyCategory } from "@/types/content";

interface ResearchPageLayoutProps {
  icon: LucideIcon;
  titleKey: string;
  descriptionKey: string;
  categories: TaxonomyCategory[];
}

export const ResearchPageLayout = ({
  icon: Icon,
  titleKey,
  descriptionKey,
  categories,
}: ResearchPageLayoutProps) => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-20 gradient-hero">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <Icon className="w-12 h-12 text-gold mx-auto mb-6" />
            <span className="text-primary-foreground/70 text-xs tracking-widest uppercase">
              {t("researchPage.researchCategory")}
            </span>
            <h1 className="heading-display text-primary-foreground mt-4 mb-6">
              {t(titleKey)}
            </h1>
            <div className="w-16 h-0.5 bg-gold mx-auto my-6" />
            <p className="text-body-large text-primary-foreground/85 max-w-2xl mx-auto">
              {t(descriptionKey)}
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
            <span className="category-tag">{t("researchPage.researchThemes")}</span>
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
                className="px-4 py-2 bg-secondary text-foreground text-sm border border-border"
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
