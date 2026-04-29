import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar, Tag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { getFeaturedResearch } from "@/data/research";
import type { ResearchItem } from "@/types/content";

export const FeaturedResearch = () => {
  const [selectedResearch, setSelectedResearch] = useState<ResearchItem | null>(null);
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";
  const items = getFeaturedResearch();

  const getText = (bilingual: { en: string; ar: string }) => {
    if (lang === "ar" && bilingual.ar) return bilingual.ar;
    return bilingual.en;
  };

  const isEnglishOnly = (item: ResearchItem) =>
    lang === "ar" && !item.summary.ar;

  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="category-tag">
            {t("featuredResearch.currentResearch")}
          </span>
          <h2 className="heading-section text-foreground mt-6 mb-4">
            {t("featuredResearch.title")}
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mx-auto my-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("featuredResearch.description")}
          </p>
        </motion.div>

        <div className="space-y-0 border-t border-border">
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="article-card cursor-pointer group"
              onClick={() => setSelectedResearch(item)}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground flex-wrap">
                    <span className="category-tag flex items-center gap-1">
                      <Tag size={10} />
                      {t("featuredResearch.researchProposal")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {item.author}
                    </span>
                    {isEnglishOnly(item) && (
                      <span className="text-xs text-muted-foreground/70 italic">
                        {t("featuredResearch.availableInEnglish")}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                    {getText(item.title)}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {getText(item.summary)}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedResearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm"
            onClick={() => setSelectedResearch(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-sm max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="category-tag flex items-center gap-1">
                      <Tag size={10} />
                      {t("featuredResearch.researchProposal")}
                    </span>
                    <span>{selectedResearch.author}</span>
                  </div>
                  <button
                    onClick={() => setSelectedResearch(null)}
                    className="p-2 bg-muted/50 rounded-full hover:bg-muted transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                {isEnglishOnly(selectedResearch) && (
                  <p className="text-xs text-muted-foreground/70 italic mb-4">
                    {t("featuredResearch.availableInEnglish")}
                  </p>
                )}

                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">
                  {getText(selectedResearch.title)}
                </h2>
                <div className="w-12 h-0.5 bg-primary/40 mb-6" />
                <p className="text-foreground/80 leading-relaxed mb-8">
                  {getText(selectedResearch.body)}
                </p>

                {selectedResearch.themes.length > 0 && (
                  <div className="mb-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      {t("research.themes")}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedResearch.themes.map((theme) => (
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

                {selectedResearch.citations.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                      {t("research.keyCitations")}
                    </h4>
                    <ul className="space-y-2">
                      {selectedResearch.citations.map((c, i) => (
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
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
