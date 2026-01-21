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
      color: "text-olive",
    },
    {
      icon: Leaf,
      titleKey: "pillars.agricultureEnvironment.title",
      descriptionKey: "pillars.agricultureEnvironment.description",
      path: "/agriculture-environment",
      color: "text-sage",
    },
    {
      icon: Shield,
      titleKey: "pillars.strategySecurity.title",
      descriptionKey: "pillars.strategySecurity.description",
      path: "/strategy-security",
      color: "text-terracotta",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
            {t("pillars.ourFocus")}
          </span>
          <h2 className="heading-section text-foreground mb-4">
            {t("pillars.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {t("pillars.description")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={pillar.path}
                className="block h-full p-8 bg-card rounded-lg border border-border hover-lift group"
              >
                <pillar.icon className={`w-10 h-10 ${pillar.color} mb-6`} />
                <h3 className="font-serif text-2xl font-medium text-foreground mb-4 group-hover:text-primary transition-colors">
                  {t(pillar.titleKey)}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {t(pillar.descriptionKey)}
                </p>
                <span className={`inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t("pillars.exploreResearch")} <ArrowRight size={16} className={isRTL ? 'rotate-180' : ''} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
