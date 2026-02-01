import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Play } from "lucide-react";
import { Link } from "react-router-dom";

const videos = [
  {
    id: "iron-condor",
    title: "Iron Condor 0DTE",
    description: "Estrategia de opciones con vencimiento el mismo día",
    videoSrc: "/videos/iron-condor-0dte.mp4",
    isLocal: true,
  },
  {
    id: "cobre",
    title: "Trade al Cobre con Opciones",
    description: "Análisis y operativa con opciones sobre cobre",
    videoSrc: "YOUR_VIDEO_ID_2", // Replace with actual YouTube ID
    isLocal: false,
  },
  {
    id: "oro-gamma",
    title: "Posición Bajista contra el Oro",
    description: "Monetizada con el gamma squeeze del 30 de enero",
    videoSrc: "YOUR_VIDEO_ID_3", // Replace with actual YouTube ID
    isLocal: false,
  },
  {
    id: "resultados",
    title: "Estrategia de Resultados",
    description: "Operativa en torno a reportes de ganancias",
    videoSrc: "YOUR_VIDEO_ID_4", // Replace with actual YouTube ID
    isLocal: false,
  },
];

const VideoPage = () => {
  const { language } = useLanguage();
  const [selectedVideo, setSelectedVideo] = useState(videos[0]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-4 py-24">
        <div className="max-w-6xl mx-auto">
          <Link to="/">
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
              ? 'Selecciona un video para ver nuestro análisis de mercado.'
              : 'Select a video to watch our market analysis.'}
          </p>

          {/* Video Selection Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {videos.map((video) => (
              <button
                key={video.id}
                onClick={() => setSelectedVideo(video)}
                className={`p-4 rounded-xl border text-left transition-all duration-300 ${
                  selectedVideo.id === video.id
                    ? 'bg-primary/20 border-primary shadow-lg shadow-primary/20'
                    : 'bg-card/50 border-primary/10 hover:bg-card/80 hover:border-primary/30'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Play className={`h-4 w-4 ${selectedVideo.id === video.id ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className={`font-semibold text-sm ${selectedVideo.id === video.id ? 'text-primary' : 'text-foreground'}`}>
                    {video.title}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {video.description}
                </p>
              </button>
            ))}
          </div>

          {/* Selected Video Title */}
          <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-4 text-center">
            {selectedVideo.title}
          </h2>
          
          {/* Video Player */}
          <div className="aspect-video w-full rounded-xl overflow-hidden bg-card/50 border border-primary/10 shadow-xl">
            {selectedVideo.isLocal ? (
              <video
                className="w-full h-full"
                src={selectedVideo.videoSrc}
                title={selectedVideo.title}
                controls
              />
            ) : (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${selectedVideo.videoSrc}`}
                title={selectedVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            )}
          </div>

          {/* Video Description */}
          <p className="text-muted-foreground text-center mt-4">
            {selectedVideo.description}
          </p>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default VideoPage;
