import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import logo from "@/assets/al-kooz-logo.jpg";
import { LanguageToggle } from "@/components/LanguageToggle";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const navLinks = [
    { name: t("nav.home"), path: "/" },
    { name: t("nav.philosophy"), path: "/philosophy" },
    { name: t("nav.agricultureEnvironment"), path: "/agriculture-environment" },
    { name: t("nav.strategySecurity"), path: "/strategy-security" },
    { name: t("nav.about"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      {/* Top bar - date and social */}
      <div className="border-b border-border/50 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 py-2 flex justify-between items-center text-xs text-muted-foreground">
          <span>{new Date().toLocaleDateString(isRTL ? 'ar-LB' : 'en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          <LanguageToggle />
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center py-6">
          <Link to="/" className="flex flex-col items-center gap-2 mb-4">
            <img src={logo} alt="Al Kooz" className="h-14 md:h-16 w-auto" />
            <div className="text-center">
              <h1 className="font-serif text-2xl md:text-3xl font-semibold text-primary tracking-wide">
                {isRTL ? 'الكوز' : 'Al Kooz'}
              </h1>
              <p className="text-xs text-muted-foreground tracking-widest uppercase mt-1">
                {isRTL ? 'الاستثمار في المعرفة' : 'Investing in Knowledge'}
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation bar */}
        <nav className="hidden lg:flex items-center justify-center gap-1 border-t border-b border-border py-3">
          {navLinks.map((link, index) => (
            <span key={link.path} className="flex items-center">
              <Link
                to={link.path}
                className={`px-4 py-1 text-sm font-medium transition-colors hover:text-primary ${
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-foreground"
                }`}
              >
                {link.name}
              </Link>
              {index < navLinks.length - 1 && (
                <span className="text-border">|</span>
              )}
            </span>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex justify-center border-t border-border py-3">
          <button
            className="flex items-center gap-2 text-foreground text-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            <span>{isMenuOpen ? (isRTL ? 'إغلاق' : 'Close') : (isRTL ? 'القائمة' : 'Menu')}</span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-t border-border"
          >
            <nav className="container mx-auto px-4 py-4 flex flex-col items-center gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-sm font-medium py-2 px-4 transition-colors hover:text-primary ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-muted-foreground"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
