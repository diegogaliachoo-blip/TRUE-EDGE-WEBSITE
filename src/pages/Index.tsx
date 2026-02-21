import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import SectionBreak from "@/components/SectionBreak";
import InsightsTeaser from "@/components/InsightsTeaser";
import Insights from "@/components/Insights";
import Academy from "@/components/Academy";
import OurWork from "@/components/OurWork";
import PortfolioPerformance from "@/components/PortfolioPerformance";
import About from "@/components/About";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SpanishPromoPopup from "@/components/SpanishPromoPopup";
import NewsletterPopup from "@/components/NewsletterPopup";
import AnimatedSection from "@/components/AnimatedSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SpanishPromoPopup />
      <NewsletterPopup />
      <Navigation />
      <main>
        <Hero />
        <SectionBreak />
        <AnimatedSection>
          <InsightsTeaser />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <Insights />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <Academy />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <OurWork />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <PortfolioPerformance />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <About />
        </AnimatedSection>
        <AnimatedSection delay={50}>
          <Services />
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
