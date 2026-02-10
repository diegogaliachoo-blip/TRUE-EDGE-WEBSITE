import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Insights from "@/components/Insights";
import Academy from "@/components/Academy";
import OurWork from "@/components/OurWork";
import PortfolioPerformance from "@/components/PortfolioPerformance";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SpanishPromoPopup from "@/components/SpanishPromoPopup";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SpanishPromoPopup />
      <Navigation />
      <main>
        <Hero />
        <Insights />
        <Academy />
        <OurWork />
        <PortfolioPerformance />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
