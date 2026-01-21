import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Calendar, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Research {
  id: number;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
}

const featuredResearch: Research[] = [
  {
    id: 1,
    title: "The Land and the Idea: Cultivation as Heritage",
    category: "Philosophy",
    date: "January 2026",
    excerpt: "Understanding how agriculture and culture define our collective wealth.",
    content:
      "We believe that agriculture and culture are not separate domains; they are two interconnected sides of the same ensemble of assets, the same legacy passed down generationally. Together, they define the true potential of wealth our societies own—not just economically, but socially, ecologically, and intellectually. This foundational paper explores the philosophical underpinnings of this interconnection and its implications for future generations.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80",
  },
  {
    id: 2,
    title: "Ecological Resilience in a Changing Region",
    category: "Agriculture & Environment",
    date: "December 2025",
    excerpt: "Pathways to sustainable cultivation and environmental stewardship.",
    content:
      "As our region faces unprecedented environmental challenges, this research explores the intersection of traditional agricultural practices and modern ecological science. We examine how communities can build resilience through sustainable land management, water conservation, and the preservation of indigenous farming knowledge. The paper presents case studies from across the region, highlighting successful models of ecological restoration.",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80",
  },
  {
    id: 3,
    title: "Power Structures and Regional Transformation",
    category: "Strategy & Security",
    date: "November 2025",
    excerpt: "Analyzing the shifting dynamics of power in our contemporary era.",
    content:
      "The region is entering a new, uncertain paradigm of power distribution—a shift that is unsettling old hierarchies and creating new social, political, and environmental fluctuations. This strategic analysis examines the forces driving these changes, the implications for regional stability, and the pathways communities might take to navigate this transformation while preserving their heritage and autonomy.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
];

export const FeaturedResearch = () => {
  const [selectedResearch, setSelectedResearch] = useState<Research | null>(null);

  return (
    <section className="py-24 gradient-subtle">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-wider uppercase mb-4 block">
            Latest Publications
          </span>
          <h2 className="heading-section text-foreground mb-4">
            Featured Research
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our foundational papers that bridge rigorous research with 
            accessible knowledge for communities across all backgrounds.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredResearch.map((research, index) => (
            <motion.article
              key={research.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => setSelectedResearch(research)}
            >
              <div className="overflow-hidden rounded-lg mb-4">
                <img
                  src={research.image}
                  alt={research.title}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-center gap-3 mb-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Tag size={14} />
                  {research.category}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} />
                  {research.date}
                </span>
              </div>
              <h3 className="font-serif text-xl font-medium text-foreground group-hover:text-primary transition-colors mb-2">
                {research.title}
              </h3>
              <p className="text-muted-foreground">{research.excerpt}</p>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Research Popup */}
      <AnimatePresence>
        {selectedResearch && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/60 backdrop-blur-sm"
            onClick={() => setSelectedResearch(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedResearch.image}
                  alt={selectedResearch.title}
                  className="w-full h-64 object-cover rounded-t-xl"
                />
                <button
                  onClick={() => setSelectedResearch(null)}
                  className="absolute top-4 right-4 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Tag size={14} />
                    {selectedResearch.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {selectedResearch.date}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-foreground mb-6">
                  {selectedResearch.title}
                </h2>
                <p className="text-foreground/80 leading-relaxed mb-8">
                  {selectedResearch.content}
                </p>
                <Button className="gap-2">
                  Read Full Paper <ExternalLink size={16} />
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
