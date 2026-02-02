import { Linkedin, Instagram, Twitter, Send, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import discordLogo from "@/assets/discord-logo.png";
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground">
              © {currentYear} True-Edge Academy. All rights reserved.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Master options trading with expert insights.
            </p>
          </div>

          <div className="flex gap-6 items-center">
            <a
              href="https://www.linkedin.com/in/diego-l%C3%B3pez-galiacho-9a850526b/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/tradingthedge?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://x.com/Diegofx_10"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="X (Twitter)"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <a
              href="https://www.youtube.com/channel/UCHJWu0kJ2OqPZV-fkw72gYA"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="YouTube"
            >
              <Youtube className="h-5 w-5" />
            </a>
            <a
              href="https://web.telegram.org/k/#@fcmeurope"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Telegram"
            >
              <Send className="h-5 w-5" />
            </a>
            <Link
              to="/services"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Discord"
            >
              <img src={discordLogo} alt="Discord" className="h-5 w-5 opacity-60 hover:opacity-100 transition-opacity" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
