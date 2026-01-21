import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/al-kooz-logo.jpg";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-primary text-primary-foreground py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Al Kooz" className="h-10 w-auto brightness-200" />
              <span className="font-serif text-2xl font-semibold">Al Kooz</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed max-w-md">
              {t("footer.tagline")}
            </p>
          </div>

          {/* Research Areas */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">{t("footer.researchAreas")}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/philosophy" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t("nav.philosophy")}
                </Link>
              </li>
              <li>
                <Link to="/agriculture-environment" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t("nav.agricultureEnvironment")}
                </Link>
              </li>
              <li>
                <Link to="/strategy-security" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t("nav.strategySecurity")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-medium mb-4">{t("footer.quickLinks")}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t("footer.aboutUs")}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  {t("nav.contact")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-primary-foreground/60 text-sm">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
};
