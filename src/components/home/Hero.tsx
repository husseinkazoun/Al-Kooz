import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowRight, BookOpen, Leaf, Shield } from "lucide-react";
import alkozPattern from "@/assets/alkoz-pattern.png";

export const Hero = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const pillars = [
    {
      label: isRTL ? 'الفلسفة' : 'Philosophy',
      desc: isRTL ? 'التفكير النقدي' : 'Critical Thinking',
      path: '/philosophy',
      icon: BookOpen
    },
    {
      label: isRTL ? 'الزراعة والبيئة' : 'Agriculture & Environment',
      desc: isRTL ? 'الاستدامة' : 'Sustainability',
      path: '/agriculture-environment',
      icon: Leaf
    },
    {
      label: isRTL ? 'الاستراتيجية والأمن' : 'Strategy & Security',
      desc: isRTL ? 'التحليل الإقليمي' : 'Regional Analysis',
      path: '/strategy-security',
      icon: Shield
    },
  ];

  return (
    <section className="relative min-h-[85vh] flex items-center gradient-hero overflow-hidden">
      {/* Pattern background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${alkozPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Accent shapes */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className={`max-w-4xl mx-auto ${isRTL ? 'lg:grid-flow-dense' : ''}`}>
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: isRTL ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className={`text-center lg:text-left ${isRTL ? 'lg:text-right lg:col-start-2' : ''}`}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-block text-accent font-semibold text-sm tracking-widest uppercase mb-6 px-4 py-2 bg-accent/10 rounded-full"
            >
              {t("hero.tagline")}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="heading-display text-primary-foreground mb-6 leading-tight"
            >
              {t("hero.title")}{" "}
              <span className="text-accent">{t("hero.titleHighlight")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-body-large text-primary-foreground/80 mb-10 max-w-xl"
            >
              {t("hero.description")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`flex flex-wrap gap-4 ${isRTL ? 'justify-center lg:justify-end' : 'justify-center lg:justify-start'}`}
            >
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-6 text-base rounded-xl"
              >
                <Link to="/about" className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t("hero.discoverMission")}
                  <ArrowRight size={18} className={isRTL ? 'rotate-180' : ''} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:border-white/60 font-semibold px-8 py-6 text-base rounded-xl backdrop-blur-sm"
              >
                <Link to="/contact">{t("hero.getInTouch")}</Link>
              </Button>
            </motion.div>
          </motion.div>

        </div>

        {/* Research Pillars - Clickable with hover circles */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-20 pt-10 border-t border-primary-foreground/20"
        >
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 ${isRTL ? 'text-right' : 'text-left'}`}>
            {pillars.map((pillar, index) => (
              <Link
                key={index}
                to={pillar.path}
                className="group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
                  className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 hover:bg-white/10 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {/* Mini circle with icon - similar to main Al Kooz circle */}
                  <div className="relative">
                    <div className="absolute inset-0 -m-1 border border-accent/0 group-hover:border-accent/50 rounded-full transition-all duration-300 group-hover:scale-110" />
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-foreground/10 to-accent/20 backdrop-blur-sm flex items-center justify-center border border-primary-foreground/20 group-hover:border-accent/40 transition-all duration-300 group-hover:scale-105">
                      <pillar.icon className="w-6 h-6 text-accent" />
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="flex flex-col">
                    <span className="text-accent font-semibold text-lg mb-1 group-hover:text-white transition-colors">{pillar.label}</span>
                    <span className="text-primary-foreground/60 text-sm">{pillar.desc}</span>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
