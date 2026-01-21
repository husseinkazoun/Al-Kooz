import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Leaf, Shield, ArrowUpRight } from "lucide-react";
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
      gradient: "from-primary/20 to-primary/5",
      iconBg: "bg-primary/10",
      iconColor: "text-primary",
      size: "large", // Will span 2 columns on desktop
    },
    {
      icon: Leaf,
      titleKey: "pillars.agricultureEnvironment.title",
      descriptionKey: "pillars.agricultureEnvironment.description",
      path: "/agriculture-environment",
      gradient: "from-accent/20 to-accent/5",
      iconBg: "bg-accent/10",
      iconColor: "text-accent",
      size: "normal",
    },
    {
      icon: Shield,
      titleKey: "pillars.strategySecurity.title",
      descriptionKey: "pillars.strategySecurity.description",
      path: "/strategy-security",
      gradient: "from-earth/20 to-earth/5",
      iconBg: "bg-earth/10",
      iconColor: "text-earth",
      size: "normal",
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
          className={`mb-16 ${isRTL ? 'text-right' : 'text-left'}`}
        >
          <span className="category-tag mb-4 inline-block">
            {t("pillars.ourFocus")}
          </span>
          <h2 className="heading-section text-foreground mt-4 mb-6">
            {t("pillars.title")}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            {t("pillars.description")}
          </p>
        </motion.div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.path}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={pillar.size === 'large' ? 'md:col-span-2' : ''}
            >
              <Link
                to={pillar.path}
                className={`group block h-full p-8 md:p-10 rounded-xl border border-border bg-card hover:shadow-xl hover:border-primary/20 transition-all duration-300 bg-gradient-to-br ${pillar.gradient}`}
              >
                <div className={`h-full flex flex-col ${pillar.size === 'large' ? 'md:flex-row md:items-center md:gap-12' : ''}`}>
                  {/* Icon Container */}
                  <div className={`mb-6 ${pillar.size === 'large' ? 'md:mb-0' : ''}`}>
                    <div className={`w-16 h-16 ${pillar.iconBg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <pillar.icon className={`w-8 h-8 ${pillar.iconColor}`} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <div className={`flex items-start justify-between gap-4 mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <h3 className="font-display text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {t(pillar.titleKey)}
                      </h3>
                      <div className={`p-2 rounded-full bg-foreground/5 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 ${isRTL ? 'rotate-180' : ''}`}>
                        <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>

                    <p className="text-muted-foreground leading-relaxed">
                      {t(pillar.descriptionKey)}
                    </p>

                    <div className={`mt-6 flex items-center gap-2 text-primary font-medium text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span>{t("pillars.exploreResearch")}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
