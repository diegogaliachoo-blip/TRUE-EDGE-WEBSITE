import { useState, useEffect } from "react";
import { Menu, X, Send, Youtube } from "lucide-react";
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
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  const handleNavClick = (link: { href: string; section: string | null }) => {
    setMobileMenuOpen(false);
    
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

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-300 ${scrolled && !mobileMenuOpen ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"}`}>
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

        {/* Mobile: Hamburger top-left + Logo center (only when menu is CLOSED) */}
        {!mobileMenuOpen && (
          <div className="flex md:hidden items-center justify-between py-2">
            <button 
              onClick={() => setMobileMenuOpen(true)} 
              className="text-foreground p-1"
            >
              <Menu size={26} />
            </button>
            <Link to="/" className="absolute left-1/2 -translate-x-1/2">
              <img src={logo} alt="True-Edge Academy" className="h-14 w-auto brightness-0 invert" />
            </Link>
            <LanguageSwitcher />
          </div>
        )}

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

      {/* Mobile Full-Screen Menu - always mounted, toggled via opacity */}
      <div 
        className={`md:hidden fixed inset-0 z-[200] flex flex-col transition-opacity duration-300 ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
        style={{ backgroundColor: 'hsl(210, 50%, 12%)' }}
      >
          {/* Header row inside overlay */}
          <div className="flex items-center justify-between px-4 py-3">
            <button 
              onClick={() => setMobileMenuOpen(false)} 
              className="text-foreground p-1"
            >
              <X size={26} />
            </button>
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="absolute left-1/2 -translate-x-1/2">
              <img src={logo} alt="True-Edge Academy" className="h-14 w-auto brightness-0 invert" />
            </Link>
            <LanguageSwitcher />
          </div>

          {/* Menu content */}
          <div className="flex flex-col items-center justify-between h-[calc(100%-60px)] pb-12 px-8">
            {/* Navigation links */}
            <div className="flex flex-col items-center gap-7 flex-1 justify-center">
              {navLinks.map((link, index) => (
                <button 
                  key={link.name} 
                  onClick={() => handleNavClick(link)} 
                  className="text-foreground text-2xl font-display font-bold tracking-wide hover:text-primary transition-all duration-500 opacity-100 translate-y-0"
                  style={{ animationDelay: `${100 + index * 80}ms` }}
                >
                  {link.name}
                </button>
              ))}
            </div>
            
            {/* Social icons at bottom */}
            <div className="flex gap-6 pt-6 border-t border-foreground/10">
              <Link to="/services" className="hover:opacity-80 transition-opacity" onClick={() => setMobileMenuOpen(false)}>
                <img src={discordLogo} alt="Discord" className="h-6 w-6" />
              </Link>
              <a href="https://www.youtube.com/@TrueEdgeInsights" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube size={24} />
              </a>
              <a href="https://t.me/+Jw_qsew2qfBkZjQ0" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Send size={24} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
