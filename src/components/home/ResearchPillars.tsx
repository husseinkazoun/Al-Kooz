import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Leaf, Shield, ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export const ResearchPillars = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const pillars = [
    {
      icon: BookOpen,
      titleKey: "pillars.philosophy.title",
      descriptionKey: "pillars.philosophy.description",
      path: "/philosophy",
    },
    {
      icon: Leaf,
      titleKey: "pillars.agricultureEnvironment.title",
      descriptionKey: "pillars.agricultureEnvironment.description",
      path: "/agriculture-environment",
    },
    {
      icon: Shield,
      titleKey: "pillars.strategySecurity.title",
      descriptionKey: "pillars.strategySecurity.description",
      path: "/strategy-security",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="category-tag">
            {t("pillars.ourFocus")}
          </span>
          <h2 className="heading-section text-foreground mt-6 mb-4">
            {t("pillars.title")}
          </h2>
          <div className="w-16 h-0.5 bg-primary/40 mx-auto my-6" />
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("pillars.description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-border">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`border-b md:border-b-0 ${index < pillars.length - 1 ? 'md:border-r' : ''} border-border`}
            >
              <Link
                to={pillar.path}
                className="block h-full p-8 hover:bg-muted/30 transition-colors group"
              >
                <pillar.icon className="w-8 h-8 text-primary mb-6" />
                <h3 className="font-serif text-xl font-medium text-foreground mb-4 group-hover:text-primary transition-colors">
                  {t(pillar.titleKey)}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                  {t(pillar.descriptionKey)}
                </p>
                <span className={`inline-flex items-center gap-2 text-primary font-medium text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t("pillars.exploreResearch")} 
                  <ArrowRight size={14} className={`transition-transform group-hover:translate-x-1 ${isRTL ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
