import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const VideoPage = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <Link to="/#our-work">
            <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {language === 'es' ? 'Volver' : 'Back'}
            </Button>
          </Link>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-center">
            {language === 'es' 
              ? 'Análisis Clásico de True Edge' 
              : 'True Edge Classic Analysis'}
          </h1>
          
          <p className="text-muted-foreground text-center mb-8">
            {language === 'es'
              ? 'Descubre cómo analizamos el mercado y detectamos oportunidades de opciones.'
              : 'Discover how we analyze the market and detect options opportunities.'}
          </p>
          
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-card/50 border border-primary/10 shadow-xl">
            {/* Replace the src with your actual YouTube embed URL */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
              title="True Edge Analysis Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default VideoPage;
