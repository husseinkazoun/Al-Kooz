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
    <section className="relative min-h-screen flex items-center gradient-hero overflow-hidden">
      {/* Pattern background - full coverage */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${alkozPattern})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-primary/40" />

      {/* Accent shapes - larger and more prominent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/15 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-primary-foreground/5 rounded-full blur-[150px]" />

      <div className="w-full px-6 md:px-12 lg:px-20 relative z-10">
        <div className="max-w-7xl mx-auto text-center">
          {/* Text Content - Full width centered */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-block text-accent font-bold text-sm md:text-base tracking-[0.3em] uppercase mb-8 px-6 py-3 bg-accent/15 backdrop-blur-sm rounded-full border border-accent/30"
            >
              {t("hero.tagline")}
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-primary-foreground mb-8 leading-[1.1] tracking-tight"
            >
              {t("hero.title")}
              <br />
              <span className="text-accent drop-shadow-[0_0_30px_hsl(var(--accent)/0.5)]">{t("hero.titleHighlight")}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/85 mb-12 max-w-4xl mx-auto leading-relaxed font-light"
            >
              {t("hero.description")}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-6 justify-center"
            >
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-10 py-7 text-lg rounded-2xl shadow-[0_10px_40px_-10px_hsl(var(--accent)/0.5)] hover:shadow-[0_15px_50px_-10px_hsl(var(--accent)/0.6)] transition-all duration-300 hover:-translate-y-1"
              >
                <Link to="/about" className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  {t("hero.discoverMission")}
                  <ArrowRight size={22} className={isRTL ? 'rotate-180' : ''} />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-2 border-primary-foreground/40 bg-primary-foreground/10 text-primary-foreground hover:bg-primary-foreground/20 hover:border-primary-foreground/60 font-bold px-10 py-7 text-lg rounded-2xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
              >
                <Link to="/contact">{t("hero.getInTouch")}</Link>
              </Button>
            </motion.div>
          </motion.div>

        </div>

        {/* Research Pillars - Full width with prominent styling */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-24 pt-12 border-t border-primary-foreground/20 max-w-7xl mx-auto"
        >
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 ${isRTL ? 'text-right' : 'text-left'}`}>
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
                  className={`flex items-center gap-5 p-6 rounded-2xl transition-all duration-300 bg-transparent hover:bg-primary-foreground/5 border border-primary-foreground/10 hover:border-primary-foreground/30 ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  {/* Icon container */}
                  <div className="relative flex-shrink-0">
                    <div className="absolute inset-0 -m-2 border-2 border-accent/0 group-hover:border-accent/50 rounded-full transition-all duration-300 group-hover:scale-110" />
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-foreground/15 to-accent/25 backdrop-blur-sm flex items-center justify-center border-2 border-primary-foreground/20 group-hover:border-accent/50 transition-all duration-300 group-hover:scale-105 shadow-lg">
                      <pillar.icon className="w-7 h-7 text-accent" />
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="flex flex-col">
                    <span className="text-accent font-bold text-xl mb-1 group-hover:text-primary-foreground transition-colors">{pillar.label}</span>
                    <span className="text-primary-foreground/60 text-base">{pillar.desc}</span>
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
