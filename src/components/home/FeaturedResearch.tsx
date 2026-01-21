import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";

interface Research {
  id: number;
  titleKey: string;
  categoryKey: string;
  dateKey: string;
  excerptKey: string;
  contentKey: string;
  image: string;
}

const featuredResearch: Research[] = [
  {
    id: 1,
    titleKey: "featuredResearch.research1.title",
    categoryKey: "featuredResearch.research1.category",
    dateKey: "featuredResearch.research1.date",
    excerptKey: "featuredResearch.research1.excerpt",
    contentKey: "featuredResearch.research1.content",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
  },
  {
    id: 2,
    titleKey: "featuredResearch.research2.title",
    categoryKey: "featuredResearch.research2.category",
    dateKey: "featuredResearch.research2.date",
    excerptKey: "featuredResearch.research2.excerpt",
    contentKey: "featuredResearch.research2.content",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  },
  {
    id: 3,
    titleKey: "featuredResearch.research3.title",
    categoryKey: "featuredResearch.research3.category",
    dateKey: "featuredResearch.research3.date",
    excerptKey: "featuredResearch.research3.excerpt",
    contentKey: "featuredResearch.research3.content",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
];

export const FeaturedResearch = () => {
  const [selectedResearch, setSelectedResearch] = useState<Research | null>(null);
  const { t } = useTranslation();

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
            {t("featuredResearch.latestPublications")}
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
          {featuredResearch.map((research, index) => (
            <motion.article
              key={research.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="article-card cursor-pointer group"
              onClick={() => setSelectedResearch(research)}
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-48 flex-shrink-0">
                  <img
                    src={research.image}
                    alt={t(research.titleKey)}
                    className="w-full h-32 md:h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground">
                    <span className="category-tag flex items-center gap-1">
                      <Tag size={10} />
                      {t(research.categoryKey)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {t(research.dateKey)}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                    {t(research.titleKey)}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {t(research.excerptKey)}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Research Popup */}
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
              <div className="relative">
                <img
                  src={selectedResearch.image}
                  alt={t(selectedResearch.titleKey)}
                  className="w-full h-56 object-cover"
                />
                <button
                  onClick={() => setSelectedResearch(null)}
                  className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4 text-xs text-muted-foreground">
                  <span className="category-tag flex items-center gap-1">
                    <Tag size={10} />
                    {t(selectedResearch.categoryKey)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {t(selectedResearch.dateKey)}
                  </span>
                </div>
                <h2 className="font-serif text-2xl font-medium text-foreground mb-6">
                  {t(selectedResearch.titleKey)}
                </h2>
                <div className="w-12 h-0.5 bg-primary/40 mb-6" />
                <p className="text-foreground/80 leading-relaxed mb-8">
                  {t(selectedResearch.contentKey)}
                </p>
                <Button className="gap-2">
                  {t("featuredResearch.readFullPaper")} <ExternalLink size={14} />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
