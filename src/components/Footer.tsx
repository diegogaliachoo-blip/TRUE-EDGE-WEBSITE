import { Linkedin, Instagram, Twitter, Send, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import discordLogo from "@/assets/discord-logo.png";
import logo from "@/assets/te-logo-white.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { language } = useLanguage();

  const navLinks = [
    { label: language === 'es' ? 'Inicio' : 'Home', href: '/' },
    { label: 'True Edge Insights', href: '/' },
    { label: language === 'es' ? 'Academia' : 'Academy', href: '/' },
    { label: language === 'es' ? 'Servicios' : 'Services', href: '/services' },
    { label: language === 'es' ? 'Contacto' : 'Contact', href: '/' },
  ];

  return (
    <footer className="bg-background border-t border-border/50 py-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="TE" className="h-8 w-auto brightness-0 invert opacity-70" />
            <span className="text-sm font-display font-semibold text-foreground tracking-[0.1em] uppercase">
              True Edge Academy
            </span>
          </div>

          <nav className="flex flex-wrap justify-center gap-6" aria-label="Footer navigation">
            {navLinks.map(link => (
              <Link
                key={link.label}
                to={link.href}
                className="text-xs tracking-[0.1em] uppercase font-sans text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex justify-center gap-5 mb-6">
          <a href="https://www.linkedin.com/in/diego-l%C3%B3pez-galiacho-9a850526b/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href="https://www.instagram.com/tradingthedge?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="Instagram">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="https://x.com/Diegofx_10" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="X">
            <Twitter className="h-4 w-4" />
          </a>
          <a href="https://www.youtube.com/@TrueEdgeInsights" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="YouTube">
            <Youtube className="h-4 w-4" />
          </a>
          <a href="https://web.telegram.org/k/#@fcmeurope" target="_blank" rel="noopener noreferrer" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="Telegram">
            <Send className="h-4 w-4" />
          </a>
          <Link to="/services" className="text-muted-foreground/50 hover:text-primary transition-colors" aria-label="Discord">
            <img src={discordLogo} alt="Discord" className="h-4 w-4 opacity-40 hover:opacity-80 transition-opacity" />
          </Link>
        </div>

        <p className="text-center text-[10px] md:text-xs text-muted-foreground/50 max-w-3xl mx-auto leading-relaxed">
          © {currentYear} True Edge Academy. {language === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'} | {language === 'es'
            ? 'Este sitio web tiene fines educativos e informativos y no constituye asesoramiento financiero o de inversión. El trading implica un riesgo sustancial de pérdida. Los resultados pasados no son indicativos de resultados futuros. El capital está en riesgo.'
            : 'This website is for educational and informational purposes only and does not constitute financial or investment advice. Trading involves substantial risk of loss. Past performance is not indicative of future results. Capital is at risk.'}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
