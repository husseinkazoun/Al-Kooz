import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, Leaf, Shield, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: BookOpen,
    title: "Philosophy",
    description:
      "Investigating the conceptual, ethical, and existential foundations that shape our societies and their critical relation to land, identity, and the future.",
    path: "/philosophy",
    color: "text-olive",
  },
  {
    icon: Leaf,
    title: "Agriculture & Environment",
    description:
      "Exploring our fundamental relationship with the land, the pathways to ecological resilience, and the political economy of cultivation and sustainability.",
    path: "/agriculture-environment",
    color: "text-sage",
  },
  {
    icon: Shield,
    title: "Strategy & Security",
    description:
      "Addressing power, infrastructure, conflict, and the strategic dimensions of heritage and regional transformation.",
    path: "/strategy-security",
    color: "text-terracotta",
  },
];

export const ResearchPillars = () => {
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
            Our Focus
          </span>
          <h2 className="heading-section text-foreground mb-4">
            Three Pillars of Research
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Al Kooz generates foundational research across three strategic categories, 
            each interconnected in understanding our agricultural and cultural heritages.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.title}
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
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {pillar.description}
                </p>
                <span className="inline-flex items-center gap-2 text-primary font-medium text-sm group-hover:gap-3 transition-all">
                  Explore Research <ArrowRight size={16} />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
