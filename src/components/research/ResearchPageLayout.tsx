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
  iconColor: string;
  research: Research[];
  focusAreaKeys: string[];
}

export const ResearchPageLayout = ({
  icon: Icon,
  titleKey,
  descriptionKey,
  iconColor,
  research,
  focusAreaKeys,
}: ResearchPageLayoutProps) => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <Layout>
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Icon className={`w-16 h-16 ${iconColor} mb-6`} />
            <span className="text-sand text-sm font-medium tracking-wider uppercase mb-4 block">
              {t("researchPage.researchCategory")}
            </span>
            <h1 className="heading-display text-primary-foreground mb-6">
              {t(titleKey)}
            </h1>
            <p className="text-body-large text-primary-foreground/85">
              {t(descriptionKey)}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-section text-foreground mb-4">
              {t("researchPage.focusAreas")}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              {t("researchPage.focusAreasDescription")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {focusAreaKeys.map((areaKey, index) => (
              <motion.div
                key={areaKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-secondary px-6 py-4 rounded-lg flex items-center gap-3"
              >
                <ArrowRight className={`w-4 h-4 text-primary flex-shrink-0 ${isRTL ? 'rotate-180' : ''}`} />
                <span className="text-foreground font-medium">{t(areaKey)}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-section text-foreground mb-4">
              {t("researchPage.latestResearch")}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              {t("researchPage.latestResearchDescription")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {research.map((item, index) => (
              <motion.article
                key={item.titleKey}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer bg-card rounded-lg overflow-hidden border border-border hover-lift"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={t(item.titleKey)}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {t(item.dateKey)}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-3">
                    {t(item.titleKey)}
                  </h3>
                  <p className="text-muted-foreground text-sm">{t(item.excerptKey)}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
