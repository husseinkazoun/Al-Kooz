import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Mail } from "lucide-react";
import logo from "@/assets/al-kooz-logo.jpg";
import pattern from "@/assets/alkoz-pattern.png";

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const navLinks = [
    { name: t("nav.philosophy"), path: "/philosophy" },
    { name: t("nav.agricultureEnvironment"), path: "/agriculture-environment" },
    { name: t("nav.strategySecurity"), path: "/strategy-security" },
    { name: t("footer.aboutUs"), path: "/about" },
    { name: t("nav.contact"), path: "/contact" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 ${isRTL ? 'text-right' : 'text-left'}`}>
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className={`flex items-center gap-3 mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
              <div className="relative">
                <div 
                  className="absolute inset-0 -m-2 rounded-lg opacity-50"
                  style={{
                    backgroundImage: `url(${pattern})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                  }}
                />
                <img src={logo} alt="Al Kooz" className="h-12 w-auto relative z-10 brightness-200" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold">
                  {isRTL ? 'الكوز' : 'Al Kooz'}
                </h3>
                <p className="text-primary-foreground/60 text-xs uppercase tracking-wider">
                  {isRTL ? 'الاستثمار في المعرفة' : 'Investing in Knowledge'}
                </p>
              </div>
            </div>
            <p className="text-primary-foreground/70 leading-relaxed max-w-md mb-8">
              {t("footer.tagline")}
            </p>

            {/* Newsletter Signup */}
            <div className="bg-primary-foreground/10 rounded-xl p-4 max-w-md">
              <div className={`flex items-center gap-2 mb-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <Mail size={18} className="text-accent" />
                <span className="text-sm font-medium">{isRTL ? 'اشترك في النشرة الإخبارية' : 'Subscribe to our newsletter'}</span>
              </div>
              <div className={`flex gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <input
                  type="email"
                  placeholder={isRTL ? 'بريدك الإلكتروني' : 'Your email'}
                  className={`flex-1 bg-primary-foreground/10 border border-primary-foreground/20 rounded-lg px-4 py-2 text-sm text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-accent ${isRTL ? 'text-right' : 'text-left'}`}
                />
                <button className="bg-accent hover:bg-accent/90 text-accent-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                  {isRTL ? 'اشترك' : 'Subscribe'}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{isRTL ? 'روابط سريعة' : 'Quick Links'}</h4>
            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`group flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                >
                  <span>{link.name}</span>
                  <ArrowUpRight size={14} className={`opacity-0 group-hover:opacity-100 transition-opacity ${isRTL ? 'rotate-180' : ''}`} />
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">{isRTL ? 'تواصل معنا' : 'Get in Touch'}</h4>
            <div className="flex flex-col gap-4 text-primary-foreground/70">
              <a href="mailto:info@al-kooz.org" className="hover:text-primary-foreground transition-colors">
                info@al-kooz.org
              </a>
              <div className="flex gap-4 mt-4">
                {/* Social Icons Placeholder */}
                <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <div className={`flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50 ${isRTL ? 'md:flex-row-reverse' : ''}`}>
            <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
            <span className="text-accent/70 font-medium">
              {isRTL ? 'الاستثمار في المعرفة، تسخير تراثنا' : 'Investing in Knowledge, Harnessing Our Legacies'}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
