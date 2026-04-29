import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import { useTranslation } from "react-i18next";
import { sourceItems } from "@/data/sources";

const Sources = () => {
  const { t } = useTranslation();

  const primaryBooks = sourceItems.filter(
    (s) => s.category === "primary" && s.type === "book"
  );
  const secondaryBooks = sourceItems.filter(
    (s) => s.category === "secondary" && s.type === "book"
  );
  const articles = sourceItems.filter(
    (s) => s.type === "article" || s.type === "dissertation"
  );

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
              {t("sources.pageTitle")}
            </span>
            <h1 className="heading-display text-primary-foreground mt-4 mb-6">
              {t("sources.pageTitle")}
            </h1>
            <div className="w-16 h-0.5 bg-gold mx-auto my-6" />
            <p className="text-body-large text-primary-foreground/85 max-w-2xl mx-auto">
              {t("sources.pageDescription")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Primary Books */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="category-tag">{t("sources.primarySources")}</span>
              <h2 className="heading-section text-foreground mt-4">
                {t("sources.books")}
              </h2>
            </motion.div>

            <div className="space-y-0 border-t border-border">
              {primaryBooks.map((source, index) => (
                <motion.div
                  key={source.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="py-4 border-b border-border"
                >
                  <p className="text-sm text-foreground leading-relaxed">
                    {source.citation}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Books */}
      <section className="py-16 bg-secondary border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <span className="category-tag">{t("sources.secondarySources")}</span>
              <h2 className="heading-section text-foreground mt-4">
                {t("sources.books")}
              </h2>
            </motion.div>

            <div className="space-y-0 border-t border-border">
              {secondaryBooks.map((source, index) => (
                <motion.div
                  key={source.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="py-4 border-b border-border"
                >
                  <p className="text-sm text-foreground leading-relaxed">
                    {source.citation}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles & Dissertations */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-8"
            >
              <h2 className="heading-section text-foreground mt-4">
                {t("sources.articles")}
              </h2>
            </motion.div>

            <div className="space-y-0 border-t border-border">
              {articles.map((source, index) => (
                <motion.div
                  key={source.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="py-4 border-b border-border"
                >
                  <p className="text-sm text-foreground leading-relaxed">
                    {source.citation}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Sources;
