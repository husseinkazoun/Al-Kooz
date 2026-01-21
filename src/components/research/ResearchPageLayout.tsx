import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { LucideIcon, Calendar, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

interface Research {
  titleKey: string;
  dateKey: string;
  excerptKey: string;
  image: string;
}

interface ResearchPageLayoutProps {
  icon: LucideIcon;
  titleKey: string;
  descriptionKey: string;
  iconColor?: string;
  research: Research[];
  focusAreaKeys: string[];
}

export const ResearchPageLayout = ({
  icon: Icon,
  titleKey,
  descriptionKey,
  research,
  focusAreaKeys,
}: ResearchPageLayoutProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <Layout>
      {/* Hero Section - Academic style */}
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

      {/* Focus Areas - Clean grid */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="category-tag">{t("researchPage.focusAreas")}</span>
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
                className="px-4 py-2 bg-secondary text-foreground text-sm border border-border"
              >
                {t(areaKey)}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      {/* Research Papers - List style like Arab Media Society */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <span className="category-tag">{t("researchPage.latestResearch")}</span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("researchPage.latestResearchDescription")}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-0 border-t border-border">
            {research.map((item, index) => (
              <motion.article
                key={item.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="article-card group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-40 flex-shrink-0">
                    <img
                      src={item.image}
                      alt={t(item.titleKey)}
                      className="w-full h-28 md:h-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
                      <Calendar size={12} />
                      <span>{t(item.dateKey)}</span>
                    </div>
                    <h3 className="font-serif text-lg font-medium text-foreground group-hover:text-primary transition-colors mb-2">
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
