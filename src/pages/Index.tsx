import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Insights from "@/components/Insights";
import Academy from "@/components/Academy";
import OurWork from "@/components/OurWork";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <Insights />
        <Academy />
        <OurWork />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
