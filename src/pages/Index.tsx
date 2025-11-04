import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Insights from "@/components/Insights";
import Academy from "@/components/Academy";
import OurWork from "@/components/OurWork";
import PortfolioPerformance from "@/components/PortfolioPerformance";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <LanguageSwitcher />
      <Navigation />
      <main>
        <Hero />
        <Insights />
        <Academy />
        <OurWork />
        <PortfolioPerformance />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
