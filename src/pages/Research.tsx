import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { BookOpen, Tag, User } from "lucide-react";
import { useTranslation } from "react-i18next";
import { researchItems } from "@/data/research";
import type { ResearchItem } from "@/types/content";

const statusLabels: Record<ResearchItem["status"], string> = {
  proposal: "research.statusProposal",
  published: "research.statusPublished",
  coming_soon: "research.statusComingSoon",
  internal: "",
};

const Research = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";

  const publicItems = researchItems.filter((r) => r.status !== "internal");

  const getText = (bilingual: { en: string; ar: string }) => {
    if (lang === "ar" && bilingual.ar) return bilingual.ar;
    return bilingual.en;
  };

  const isEnglishOnly = (item: ResearchItem) =>
    lang === "ar" && !item.body.ar;

  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-20 gradient-hero">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <BookOpen className="w-12 h-12 text-gold mx-auto mb-6" />
            <span className="text-primary-foreground/70 text-xs tracking-widest uppercase">
              {t("research.pageTitle")}
            </span>
            <h1 className="heading-display text-primary-foreground mt-4 mb-6">
              {t("research.pageTitle")}
            </h1>
            <div className="w-16 h-0.5 bg-gold mx-auto my-6" />
            <p className="text-body-large text-primary-foreground/85 max-w-2xl mx-auto">
              {t("research.pageDescription")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Research Listing */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto space-y-8">
            {publicItems.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 border border-border bg-card"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground flex-wrap">
                  <span className="category-tag flex items-center gap-1">
                    <Tag size={10} />
                    {t(statusLabels[item.status])}
                  </span>
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    {item.author}
                  </span>
                  {isEnglishOnly(item) && (
                    <span className="text-xs text-muted-foreground/70 italic">
                      {t("featuredResearch.availableInEnglish")}
                    </span>
                  )}
                </div>

                {/* Title & Body */}
                <h2 className="font-serif text-xl font-medium text-foreground mb-4">
                  {getText(item.title)}
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {getText(item.body)}
                </p>

                {/* Themes */}
                {item.themes.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      {t("research.themes")}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {item.themes.map((theme) => (
                        <span
                          key={theme}
                          className="px-3 py-1 bg-secondary text-foreground text-xs border border-border"
                        >
                          {theme}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Citations */}
                {item.citations.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      {t("research.keyCitations")}
                    </h4>
                    <ul className="space-y-2">
                      {item.citations.map((c, i) => (
                        <li
                          key={i}
                          className="text-xs text-muted-foreground leading-relaxed pl-4 border-l-2 border-border"
                        >
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Source basis */}
                <p className="text-xs text-muted-foreground/60 mt-4 italic">
                  {t("research.sourceBasis")}: {item.sourceBasis}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Research;
