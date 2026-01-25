import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { motion } from "framer-motion";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { useTranslation } from "react-i18next";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast.success(t("contact.successMessage"));
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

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
              {t("contact.getInTouch")}
            </span>
            <h1 className="heading-display text-primary-foreground mt-4 mb-6">
              {t("contact.contactUs")}
            </h1>
            <div className="w-16 h-0.5 bg-accent mx-auto my-6" />
            <p className="text-body-large text-primary-foreground/85">
              {t("contact.heroDescription")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-serif text-2xl font-medium text-foreground mb-4">
                  {t("contact.joinUs")}
                </h2>
                <div className="w-12 h-0.5 bg-primary/40 mb-6" />
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {t("contact.joinUsDescription")}
                </p>

                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 border border-border">
                    <Mail className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium text-foreground text-sm mb-1">{t("contact.email")}</h3>
                      <p className="text-muted-foreground text-sm">contact@alkooz.org</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 border border-border">
                    <MapPin className="w-5 h-5 text-primary mt-0.5" />
                    <div>
                      <h3 className="font-medium text-foreground text-sm mb-1">{t("contact.region")}</h3>
                      <p className="text-muted-foreground text-sm">{t("contact.regionValue")}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 p-6 bg-secondary border border-border">
                  <h3 className="font-serif text-lg font-medium text-foreground mb-2">
                    {t("contact.supportResearch")}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {t("contact.supportDescription")}
                  </p>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <form onSubmit={handleSubmit} className="border border-border p-8">
                  <h3 className="font-serif text-xl font-medium text-foreground mb-6">
                    {t("contact.sendMessage")}
                  </h3>

                  <div className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                          {t("contact.name")}
                        </label>
                        <Input
                          id="name"
                          name="name"
                          required
                          placeholder={t("contact.namePlaceholder")}
                          className="rounded-none border-border"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                          {t("contact.emailLabel")}
                        </label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          required
                          placeholder={t("contact.emailPlaceholder")}
                          className="rounded-none border-border"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">
                        {t("contact.subject")}
                      </label>
                      <Input
                        id="subject"
                        name="subject"
                        required
                        placeholder={t("contact.subjectPlaceholder")}
                        className="rounded-none border-border"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                        {t("contact.message")}
                      </label>
                      <Textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder={t("contact.messagePlaceholder")}
                        className="rounded-none border-border resize-none"
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full rounded-none gap-2" disabled={isSubmitting}>
                      {isSubmitting ? t("contact.sending") : (
                        <>
                          {t("contact.send")} <Send size={14} />
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
