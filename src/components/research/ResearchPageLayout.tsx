import { motion } from "framer-motion";
import { Layout } from "@/components/layout/Layout";
import { LucideIcon, Calendar, Tag, ArrowRight } from "lucide-react";

interface Research {
  title: string;
  date: string;
  excerpt: string;
  image: string;
}

interface ResearchPageLayoutProps {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  description: string;
  iconColor: string;
  research: Research[];
  focusAreas: string[];
}

export const ResearchPageLayout = ({
  icon: Icon,
  title,
  subtitle,
  description,
  iconColor,
  research,
  focusAreas,
}: ResearchPageLayoutProps) => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-24 gradient-hero">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Icon className={`w-16 h-16 ${iconColor} mb-6`} />
            <span className="text-sand text-sm font-medium tracking-wider uppercase mb-4 block">
              {subtitle}
            </span>
            <h1 className="heading-display text-primary-foreground mb-6">
              {title}
            </h1>
            <p className="text-body-large text-primary-foreground/85">
              {description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-section text-foreground mb-4">
              Focus Areas
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Our research in this category explores interconnected themes that 
              contribute to a deeper understanding of our collective heritage.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {focusAreas.map((area, index) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-secondary px-6 py-4 rounded-lg flex items-center gap-3"
              >
                <ArrowRight className="w-4 h-4 text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Research Papers */}
      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="heading-section text-foreground mb-4">
              Latest Research
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl">
              Explore our published papers and ongoing investigations in this field.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {research.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer bg-card rounded-lg overflow-hidden border border-border hover-lift"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{item.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
