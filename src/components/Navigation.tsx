import { useState, useEffect } from "react";
import { Menu, X, Send } from "lucide-react";
import logo from "@/assets/te-logo-white.png";
import discordLogo from "@/assets/discord-logo.png";
const navLinks = [{
  name: "Home",
  href: "#home"
}, {
  name: "True Edge Insights",
  href: "#insights"
}, {
  name: "Academy",
  href: "#academy"
}, {
  name: "About",
  href: "#about"
}, {
  name: "Contact",
  href: "#contact"
}];
const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
      setMobileMenuOpen(false);
    }
  };
  return <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"}`}>
        <div className="w-full px-[33px] py-[10px]">
          {/* Logo and Social Icons Row */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1" /> {/* Spacer */}
            <img src={logo} alt="True-Edge Academy" className="h-16 w-auto brightness-0 invert" />
            <div className="flex-1 flex justify-end items-start gap-4 pt-2">
              <a href="https://discord.gg/your-discord" target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity">
                <img src={discordLogo} alt="Discord" className="h-7 w-7" />
              </a>
              <a href="https://t.me/your-telegram" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Send size={28} />
              </a>
            </div>
          </div>

          {/* Navigation Links Row - Centered */}
          <div className={`flex items-center justify-center mx-[333px] my-[3px] transition-all duration-300 ${scrolled ? 'opacity-0 h-0 overflow-hidden' : 'opacity-100'}`}>
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map(link => <button key={link.name} onClick={() => scrollToSection(link.href)} className="text-muted-foreground hover:text-primary transition-colors relative group">
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                </button>)}
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-foreground">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && <div className="md:hidden mt-4 pb-4 animate-fade-in">
              <div className="flex flex-col space-y-4">
                {navLinks.map(link => <button key={link.name} onClick={() => scrollToSection(link.href)} className="text-muted-foreground hover:text-primary transition-colors text-left">
                    {link.name}
                  </button>)}
              </div>
            </div>}
        </div>
      </nav>

      {/* Sticky Logo when scrolled */}
      <div className={`fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border transition-all duration-300 ${scrolled ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"}`}>
        <div className="w-full px-6 py-3 flex justify-center">
          <img src={logo} alt="True-Edge Academy" className="h-10 w-auto brightness-0 invert" />
        </div>
      </div>
    </>;
};
export default Navigation;