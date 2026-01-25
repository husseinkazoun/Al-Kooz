import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Users, Target, Lightbulb, Film, FileText, Palette } from "lucide-react";
import { useTranslation } from "react-i18next";

const About = () => {
  const { t } = useTranslation();

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-16 md:py-20 gradient-hero">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <span className="text-primary-foreground/70 text-xs tracking-widest uppercase">
              {t("about.aboutAlKooz")}
            </span>
            <h1 className="heading-display text-primary-foreground mt-4 mb-6">
              {t("about.whoWeAre")}
            </h1>
            <div className="w-16 h-0.5 bg-accent mx-auto my-6" />
            <p className="text-body-large text-primary-foreground/85">
              {t("about.heroDescription")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Context Section */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <span className="category-tag">{t("about.coreChallenge")}</span>
              <h2 className="heading-section text-foreground mt-6 mb-4">
                {t("about.contextTitle")}
              </h2>
              <div className="w-16 h-0.5 bg-primary/40 mx-auto my-6" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-4 text-muted-foreground leading-relaxed"
            >
              <p>{t("about.contextP1")}</p>
              <p>{t("about.contextP2")}</p>
              <p>{t("about.contextP3")}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <div className="p-6 border border-border bg-secondary">
                <span className="text-primary font-medium text-sm">01</span>
                <h4 className="font-serif text-lg font-medium text-foreground mt-2 mb-2">{t("about.isolatedAcademia")}</h4>
                <p className="text-muted-foreground text-sm">{t("about.isolatedAcademiaDesc")}</p>
              </div>
              <div className="p-6 border border-border bg-secondary">
                <span className="text-primary font-medium text-sm">02</span>
                <h4 className="font-serif text-lg font-medium text-foreground mt-2 mb-2">{t("about.disorganizedInfo")}</h4>
                <p className="text-muted-foreground text-sm">{t("about.disorganizedInfoDesc")}</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="category-tag">{t("about.approachTitle")}</span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("about.approachDescription")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-b border-border max-w-4xl mx-auto">
            {[
              { icon: Users, titleKey: "about.independentResearchers", descKey: "about.independentResearchersDesc" },
              { icon: Target, titleKey: "about.focusedMission", descKey: "about.focusedMissionDesc" },
              { icon: Lightbulb, titleKey: "about.accessibleKnowledge", descKey: "about.accessibleKnowledgeDesc" },
            ].map((item, index) => (
              <motion.div
                key={item.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`p-8 bg-card text-center ${index < 2 ? 'md:border-r border-b md:border-b-0' : ''} border-border`}
              >
                <item.icon className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                  {t(item.titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm">{t(item.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Multiplier */}
      <section className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="category-tag">{t("about.ourInnovation")}</span>
            <h2 className="heading-section text-foreground mt-6 mb-4">
              {t("about.multiplierTitle")}
            </h2>
            <div className="w-16 h-0.5 bg-primary/40 mx-auto my-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t("about.multiplierDescription")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { icon: Film, titleKey: "about.documentaryFilms", descKey: "about.documentaryFilmsDesc" },
              { icon: FileText, titleKey: "about.explainerContent", descKey: "about.explainerContentDesc" },
              { icon: Palette, titleKey: "about.artisticInstallations", descKey: "about.artisticInstallationsDesc" },
            ].map((item, index) => (
              <motion.div
                key={item.titleKey}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 border border-border text-center"
              >
                <item.icon className="w-8 h-8 text-accent mx-auto mb-4" />
                <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                  {t(item.titleKey)}
                </h3>
                <p className="text-muted-foreground text-sm">{t(item.descKey)}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
