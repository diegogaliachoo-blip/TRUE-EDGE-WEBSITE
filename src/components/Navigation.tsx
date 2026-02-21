import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";
import logo from "@/assets/te-logo-white.png";

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  return (
    <nav className={`fixed top-0 left-0 right-0 z-[110] transition-all duration-500 ${scrolled ? "opacity-0 -translate-y-full" : "opacity-100 translate-y-0"}`}>
      <div className="w-full px-6 md:px-10 py-4">
        <div className="flex items-center justify-between">
          <Link to="/">
            <img src={logo} alt="True-Edge Academy" className="h-10 md:h-12 w-auto brightness-0 invert cursor-pointer" />
          </Link>
          <LanguageSwitcher />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
