import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ChevronLeft, ChevronRight, Play } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const videos = [
  {
    id: "iron-condor",
    title: "Iron Condor 0DTE",
    description: "Estrategia de opciones con vencimiento el mismo día",
    videoSrc: "/videos/iron-condor-0dte.mp4",
  },
  {
    id: "cobre",
    title: "Trade al Cobre con Opciones",
    description: "Análisis y operativa con opciones sobre cobre",
    videoSrc: "/videos/trade-cobre-opciones.mp4",
  },
  {
    id: "oro-gamma",
    title: "Posición Bajista contra el Oro",
    description: "Monetizada con el gamma squeeze del 30 de enero",
    videoSrc: "/videos/posicion-bajista-oro.mp4",
  },
];

const VideoPage = () => {
  const { language } = useLanguage();
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentVideo = videos[currentIndex];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? videos.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === videos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-5xl mx-auto">
          <Link to="/">
            <Button variant="ghost" className="mb-6 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" />
              {language === 'es' ? 'Volver' : 'Back'}
            </Button>
          </Link>
          
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3 text-center font-display">
            {language === 'es'
              ? 'Análisis Clásico de True Edge'
              : 'True Edge Classic Analysis'}
          </h1>
          <div className="gold-rule mb-8" />

          {/* Title tabs — all videos visible at top */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-8">
            {videos.map((video, index) => (
              <button
                key={video.id}
                onClick={() => setCurrentIndex(index)}
                className={[
                  "text-[10px] md:text-xs tracking-[0.18em] uppercase font-sans px-4 py-2.5 rounded-sm border transition-colors duration-200",
                  index === currentIndex
                    ? "border-primary/70 text-primary bg-primary/10"
                    : "border-border/60 text-muted-foreground hover:text-foreground hover:border-primary/40",
                ].join(" ")}
              >
                {video.title}
              </button>
            ))}
          </div>

          {/* Video Carousel */}
          <div className="relative mb-6">
            {/* Navigation Arrows */}
            <button
              onClick={goToPrevious}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 bg-card/80 hover:bg-card border border-primary/20 hover:border-primary/50 rounded-full p-2 md:p-3 transition-all duration-300 shadow-lg hover:shadow-primary/20"
              aria-label="Previous video"
            >
              <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-foreground" />
            </button>

            <button
              onClick={goToNext}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 bg-card/80 hover:bg-card border border-primary/20 hover:border-primary/50 rounded-full p-2 md:p-3 transition-all duration-300 shadow-lg hover:shadow-primary/20"
              aria-label="Next video"
            >
              <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-foreground" />
            </button>

            {/* Video Title */}
            <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-4 text-center">
              {currentVideo.title}
            </h2>
            
            {/* Video Player */}
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-card/50 border border-primary/10 shadow-xl">
              <video
                key={currentVideo.id}
                className="w-full h-full"
                src={currentVideo.videoSrc}
                title={currentVideo.title}
                controls
              />
            </div>

            {/* Video Description */}
            <p className="text-muted-foreground text-center mt-4">
              {currentVideo.description}
            </p>

            {/* Dot Indicators */}
            <div className="flex justify-center gap-2 mt-4">
              {videos.map((video, index) => (
                <button
                  key={video.id}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'bg-primary w-6'
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                  aria-label={`Go to ${video.title}`}
                />
              ))}
            </div>
          </div>

          {/* Discord CTA Card */}
          <div className="mt-12 bg-gradient-to-r from-primary/20 via-card/50 to-primary/20 rounded-2xl border border-primary/30 p-8 text-center shadow-lg shadow-primary/10">
            <div className="flex justify-center mb-4">
              <Play className="h-12 w-12 text-primary" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-foreground mb-3">
              {language === 'es' 
                ? 'Nuestra Estrategia de Volúmenes Inusuales' 
                : 'Our Unusual Volume Strategy'}
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              {language === 'es'
                ? 'Accede a análisis exclusivos en nuestro canal de Discord donde compartimos operativas con volúmenes inusuales antes de reportes de ganancias.'
                : 'Access exclusive analysis in our Discord channel where we share unusual volume setups before earnings reports.'}
            </p>
            <Button 
              onClick={() => navigate('/services')}
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold shadow-glow animate-glow"
            >
              {language === 'es' ? '¡Únete Ya!' : 'Join Now!'}
            </Button>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default VideoPage;
