import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Users, Target, Lightbulb, Film, FileText, Palette } from "lucide-react";

const About = () => {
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
            <span className="text-sand text-sm font-medium tracking-wider uppercase mb-6 block">
              About Al Kooz
            </span>
            <h1 className="heading-display text-primary-foreground mb-6">
              Who We Are
            </h1>
            <p className="text-body-large text-primary-foreground/85">
              Al Kooz was established to fill a dangerous gap in knowledge production. 
              We are an initiative of independent researchers and cultural actors 
              dedicated to a single, focused mission: the critical production of knowledge.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Context Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-section text-foreground mb-6">
                The Context: A Region at a Crossroads
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  We are living at a moment of profound and volatile transition. The region 
                  is entering a new, uncertain paradigm of power distribution—a shift that 
                  is unsettling old hierarchies and creating new social, political, and 
                  environmental fluctuations.
                </p>
                <p>
                  These are not abstract changes; they have material consequences. Our 
                  societies are overwhelmed by these forces, which strike at the foundations 
                  of our collective life.
                </p>
                <p>
                  More than anything, we lack the knowledge needed to navigate this new era. 
                  This deficit is a critical crisis for social forces who must be equipped 
                  with the insight needed to shape their own futures, not simply endure them.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-secondary rounded-xl p-8"
            >
              <h3 className="font-serif text-2xl font-medium text-foreground mb-6">
                The Core Challenge
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                The vital space for knowledge is currently a void, left wide open by 
                two diverging and failing trends:
              </p>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-medium">1</span>
                  </span>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Isolated Academia</h4>
                    <p className="text-muted-foreground text-sm">
                      An academic sphere that is increasingly isolated and operates as 
                      a closed circle.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primary font-medium">2</span>
                  </span>
                  <div>
                    <h4 className="font-medium text-foreground mb-1">Disorganized Information</h4>
                    <p className="text-muted-foreground text-sm">
                      A flood of chaotic information marked by post-truth opinion at 
                      the expense of documented facts.
                    </p>
                  </div>
                </li>
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="heading-section text-foreground mb-4">
              Our Multi-Disciplinary Approach
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              We envision a new space for knowledge that is structured, factual, and 
              methodologically sound, while also being accessible and diverse in expression.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: "Independent Researchers",
                description: "A dedicated group of researchers bringing diverse perspectives and rigorous methodology.",
              },
              {
                icon: Target,
                title: "Focused Mission",
                description: "Breaking down conventional barriers of knowledge production without betraying methodological rigor.",
              },
              {
                icon: Lightbulb,
                title: "Accessible Knowledge",
                description: "Taking knowledge out of the hands of a 'selected few' while maintaining factual accuracy.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card p-8 rounded-lg border border-border text-center"
              >
                <item.icon className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Multiplier */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
              Our Innovation
            </span>
            <h2 className="heading-section text-foreground mb-4">
              The Al Kooz Multiplier
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              For Al Kooz, a published paper is not an endpoint. It is a potential 
              beginning—a seed that can grow into multiple accessible formats.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Film,
                title: "Documentary Films",
                description: "Visual storytelling that brings research to life through compelling narratives.",
              },
              {
                icon: FileText,
                title: "Explainer Content",
                description: "Accessible breakdowns that translate complex research for wider audiences.",
              },
              {
                icon: Palette,
                title: "Artistic Installations",
                description: "Creative expressions that engage communities through immersive experiences.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-secondary p-8 rounded-lg text-center"
              >
                <item.icon className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="font-serif text-xl font-medium text-foreground mb-3">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
