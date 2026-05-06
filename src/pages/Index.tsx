import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SectionBreak from "@/components/SectionBreak";
import Insights from "@/components/Insights";
import Services from "@/components/Services";
import HowWeOperate from "@/components/HowWeOperate";
import PortfolioPerformance from "@/components/PortfolioPerformance";
import TestimonialsSection from "@/components/TestimonialsSection";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SpanishPromoPopup from "@/components/SpanishPromoPopup";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SpanishPromoPopup />
      <Navigation />
      <main>
        <Hero />
        <SectionBreak />
        <AnimatedSection>
          <Insights />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <Services />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <HowWeOperate />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <PortfolioPerformance />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <TestimonialsSection />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <About />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <Contact />
        </AnimatedSection>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
