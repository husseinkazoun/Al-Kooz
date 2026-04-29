import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Users, Target, Lightbulb, Film, FileText, Palette, Database, Tag } from "lucide-react";
import { useTranslation } from "react-i18next";
import { teamMembers } from "@/data/team";
import { databaseFields, taxonomyCategories } from "@/data/methodology";

const About = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language === "ar" ? "ar" : "en";

  const domainGroups = [
    { key: "domainAgriculture", domain: "agriculture" as const },
    { key: "domainPolitics", domain: "politics" as const },
    { key: "domainSocioculture", domain: "socioculture" as const },
  ];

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

      {/* Team Section */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="category-tag">{t("about.teamTitle")}</span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("about.teamDescription")}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-6 border border-border bg-secondary"
              >
                <h4 className="font-serif text-lg font-medium text-foreground mb-1">
                  {member.name[lang]}
                </h4>
                <p className="text-primary text-sm font-medium mb-3">
                  {member.role[lang]}
                </p>
                <p className="text-muted-foreground text-sm mb-2">
                  {member.researchFocus[lang]}
                </p>
                <p className="text-xs text-muted-foreground/70">
                  {member.languages.join(" · ")}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Methodology Section */}
      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="category-tag flex items-center gap-2 justify-center">
              <Database size={12} />
              {t("about.methodologyTitle")}
            </span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("about.methodologyDescription")}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-4">
            {databaseFields.map((field, index) => (
              <motion.div
                key={field.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="p-4 border border-border bg-card"
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-primary font-semibold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-serif text-sm font-medium text-foreground">
                    {field.name[lang]}
                  </h4>
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {field.description[lang]}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Taxonomy Section */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="category-tag flex items-center gap-2 justify-center">
              <Tag size={12} />
              {t("about.taxonomyTitle")}
            </span>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              {t("about.taxonomyDescription")}
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto space-y-8">
            {domainGroups.map((group) => {
              const cats = taxonomyCategories.filter((c) => c.domain === group.domain);
              return (
                <div key={group.domain}>
                  <h4 className="font-serif text-sm font-medium text-foreground mb-3 uppercase tracking-wider">
                    {t(`about.${group.key}`)}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {cats.map((cat) => (
                      <span
                        key={cat.code}
                        className="px-3 py-1.5 bg-secondary text-foreground text-sm border border-border"
                      >
                        <span className="font-mono text-xs text-primary mr-2">{cat.code}</span>
                        {cat.label[lang]}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8 max-w-xl mx-auto italic">
            {t("about.taxonomyNote")}
          </p>
        </div>
      </section>

      {/* The Multiplier */}
      <section className="py-16 bg-secondary border-t border-border">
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
