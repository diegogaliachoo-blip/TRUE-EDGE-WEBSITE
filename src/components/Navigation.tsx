import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "@/assets/te-logo-white.png";

type NavLink = {
  name: string;
  // Hash shown in the URL (the "logical" anchor)
  anchor: string;
  // Actual DOM id to scroll to (kept for back-compat with existing sections)
  target: string;
};

const navLinks: NavLink[] = [
  { name: "Inicio", anchor: "inicio", target: "inicio" },
  { name: "True Edge Insights", anchor: "insights", target: "insights" },
  { name: "Servicios", anchor: "servicios", target: "services" },
  { name: "Cómo Operamos", anchor: "como-operamos", target: "como-operamos" },
  { name: "Clientes", anchor: "clientes", target: "clientes" },
  { name: "Quiénes somos", anchor: "quienes-somos", target: "quienes-somos" },
  { name: "Contacto", anchor: "contacto", target: "contact" },
];

const scrollToTarget = (target: string) => {
  const el =
    document.getElementById(target) ??
    // graceful fallback if a section hasn't been renamed yet
    document.getElementById(target === "inicio" ? "home" : target);
  el?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (link: NavLink) => {
    setMobileOpen(false);
    if (location.pathname === "/") {
      // Update the URL hash without re-triggering router scroll, then smooth-scroll
      window.history.replaceState(null, "", `/#${link.anchor}`);
      scrollToTarget(link.target);
    } else {
      navigate(`/#${link.anchor}`);
    }
  };

  // Resolve hash → DOM id when landing on "/" with a hash
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const anchor = location.hash.replace("#", "");
    const link = navLinks.find((l) => l.anchor === anchor);
    const target = link?.target ?? anchor;
    setTimeout(() => scrollToTarget(target), 100);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-300 ${
        scrolled ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"
      }`}
    >
      <div className="w-full px-4 md:px-8 pt-3 pb-2 relative">
        {/* Language switcher — top right corner */}
        <div className="hidden md:flex absolute top-3 right-8">
          <LanguageSwitcher />
        </div>

        {/* Desktop — logo centered above, links centered below */}
        <div className="hidden md:flex flex-col items-center gap-2">
          <Link to="/" className="flex items-center justify-center">
            <img
              src={logo}
              alt="True Edge"
              className="brightness-0 invert opacity-85"
              style={{ height: "36px", width: "auto" }}
            />
          </Link>

          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.anchor}
                onClick={() => handleNavClick(link)}
                className="text-xs tracking-[0.14em] uppercase font-sans text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                {link.name}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="flex md:hidden items-center justify-between py-1">
          <Link to="/" className="flex items-center gap-2">
            <img
              src={logo}
              alt="TE"
              className="h-7 w-auto brightness-0 invert opacity-80"
            />
          </Link>
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex flex-col gap-1 p-1"
              aria-label="Toggle navigation"
            >
              <span
                className={`block w-5 h-px bg-foreground transition-all ${
                  mobileOpen ? "rotate-45 translate-y-[3px]" : ""
                }`}
              />
              <span
                className={`block w-5 h-px bg-foreground transition-all ${
                  mobileOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-px bg-foreground transition-all ${
                  mobileOpen ? "-rotate-45 -translate-y-[3px]" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-sm border-t border-border mt-2 py-4">
            {navLinks.map((link) => (
              <button
                key={link.anchor}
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
