import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import logo from "@/assets/al-kooz-logo.jpg";

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 md:px-6">
        {/* Top section with logo */}
        <div className="text-center mb-10">
          <img src={logo} alt="Al Kooz" className="h-12 w-auto mx-auto brightness-200 mb-4" />
          <h3 className="font-serif text-xl font-medium">
            {isRTL ? 'الكوز' : 'Al Kooz'}
          </h3>
          <p className="text-primary-foreground/70 text-sm mt-2 max-w-md mx-auto">
            {t("footer.tagline")}
          </p>
        </div>

        {/* Separator */}
        <div className="w-24 h-px bg-primary-foreground/30 mx-auto mb-10" />

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm mb-10">
          <Link to="/philosophy" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            {t("nav.philosophy")}
          </Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/agriculture-environment" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            {t("nav.agricultureEnvironment")}
          </Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/strategy-security" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            {t("nav.strategySecurity")}
          </Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/about" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            {t("footer.aboutUs")}
          </Link>
          <span className="text-primary-foreground/30">|</span>
          <Link to="/contact" className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
            {t("nav.contact")}
          </Link>
        </div>

        {/* Copyright */}
        <div className="text-center text-primary-foreground/50 text-xs">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </div>
      </div>
    </footer>
  );
};
