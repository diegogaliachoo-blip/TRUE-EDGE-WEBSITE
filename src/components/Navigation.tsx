import { useState, useEffect } from "react";
import { Send, Youtube } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "@/assets/te-logo-white.png";
import discordLogo from "@/assets/discord-logo.png";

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
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const handleNavClick = (link: { href: string; section: string | null }) => {
    if (!link.section) {
      navigate(link.href);
      return;
    }
    
    if (location.pathname === "/") {
      const element = document.querySelector(link.section);
      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    } else {
      navigate(link.href + link.section);
    }
  };
  
  useEffect(() => {
    if (location.pathname === "/" && location.hash) {
      setTimeout(() => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });
        }
      }, 100);
    }
  }, [location]);
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-300 ${scrolled ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"}`}>
      <div className="w-full px-4 md:px-[33px] py-[10px]">
        {/* Desktop: Logo and Social Icons Row */}
        <div className="hidden md:flex items-start justify-between mb-4">
          <div className="flex-1" />
          <Link to="/">
            <img src={logo} alt="True-Edge Academy" className="h-16 w-auto brightness-0 invert cursor-pointer" />
          </Link>
          <div className="flex-1 flex justify-end items-start gap-3 pt-2">
            <LanguageSwitcher />
            <Link to="/services" className="hover:opacity-80 transition-opacity">
              <img src={discordLogo} alt="Discord" className="h-7 w-7" />
            </Link>
            <a href="https://www.youtube.com/@TrueEdgeInsights" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Youtube size={28} />
            </a>
            <a href="https://t.me/+Jw_qsew2qfBkZjQ0" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
              <Send size={28} />
            </a>
          </div>
        </div>

        {/* Mobile: Logo center + Language switcher (no hamburger) */}
        <div className="flex md:hidden items-center justify-between py-2">
          <div className="w-8" />
          <Link to="/" className="absolute left-1/2 -translate-x-1/2">
            <img src={logo} alt="True-Edge Academy" className="h-14 w-auto brightness-0 invert" />
          </Link>
          <LanguageSwitcher />
        </div>

        {/* Desktop Navigation Links Row */}
        <div className={`hidden md:flex items-center justify-center mx-[333px] my-[3px] transition-all duration-300 ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
          <div className="flex items-center space-x-8">
            {navLinks.map(link => (
              <button 
                key={link.name} 
                onClick={() => handleNavClick(link)} 
                className="text-muted-foreground hover:text-primary transition-colors relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
