import { useState, useEffect } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "@/assets/te-logo-white.png";

const Navigation = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: t('nav.home'), href: "/", section: "#home" },
    { name: t('nav.insights'), href: "/", section: "#insights" },
    { name: t('nav.academy'), href: "/", section: "#academy" },
    { name: t('nav.about'), href: "/", section: "#about" },
    { name: t('nav.services'), href: "/services", section: null },
    { name: t('nav.contact'), href: "/", section: "#contact" }
  ];

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (link: { href: string; section: string | null }) => {
    setMobileOpen(false);
    if (!link.section) {
      navigate(link.href);
      return;
    }
    if (location.pathname === "/") {
      const element = document.querySelector(link.section);
      if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      navigate(link.href + link.section);
    }
  };

  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    }
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-300 ${scrolled ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"}`}>
      <div className="w-full px-4 md:px-8 py-3">
        {/* Desktop */}
        <div className="hidden md:flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="TE" className="h-10 w-auto brightness-0 invert opacity-80" />
            <span className="text-sm font-display font-semibold text-foreground tracking-[0.12em] uppercase">
              True Edge Academy
            </span>
          </Link>

          <div className="flex items-center gap-8">
            {navLinks.map(link => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="text-xs tracking-[0.12em] uppercase font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <LanguageSwitcher />
          </div>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center justify-between py-1">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="TE" className="h-8 w-auto brightness-0 invert opacity-80" />
            <span className="text-xs font-display font-semibold text-foreground tracking-[0.1em] uppercase">
              True Edge
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex flex-col gap-1 p-1"
              aria-label="Toggle navigation"
            >
              <span className={`block w-5 h-px bg-foreground transition-all ${mobileOpen ? 'rotate-45 translate-y-[3px]' : ''}`} />
              <span className={`block w-5 h-px bg-foreground transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-px bg-foreground transition-all ${mobileOpen ? '-rotate-45 -translate-y-[3px]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-sm border-t border-border mt-2 py-4">
            {navLinks.map(link => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link)}
                className="block w-full text-left px-4 py-3 text-sm tracking-[0.1em] uppercase font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
