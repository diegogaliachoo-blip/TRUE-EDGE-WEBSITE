import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MessageCircle, Users, UserCheck, ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const SERVICES = [
  {
    id: "discord",
    icon: MessageCircle,
    priceId: "price_1SaqSf9zjHapEJqJAb0h4PBh",
    price: 50,
    titleEn: "Discord Community",
    titleEs: "Comunidad Discord",
    descriptionEn: "Daily signals, analysis, and live Q&A from analysts",
    descriptionEs: "Señales diarias, análisis y Q&A en vivo con analistas",
    features: {
      en: ["Daily market signals", "Real-time analysis", "Live Q&A sessions", "Community chat"],
      es: ["Señales diarias del mercado", "Análisis en tiempo real", "Sesiones Q&A en vivo", "Chat comunitario"]
    }
  },
  {
    id: "skool",
    icon: Users,
    priceId: "price_1SaqTJ9zjHapEJqJQBoRQzRu",
    price: 75,
    titleEn: "Skool + Discord",
    titleEs: "Skool + Discord",
    descriptionEn: "Complete curriculum plus Discord access",
    descriptionEs: "Currículum completo más acceso a Discord",
    features: {
      en: ["Step-by-step curriculum", "All Discord benefits", "Structured learning path", "Course materials"],
      es: ["Currículum paso a paso", "Todos los beneficios de Discord", "Ruta de aprendizaje estructurada", "Materiales del curso"]
    },
    popular: true
  },
  {
    id: "mentorship",
    icon: UserCheck,
    priceId: "price_1SaqTc9zjHapEJqJhXSvLkMt",
    price: 300,
    titleEn: "1:1 Mentorship",
    titleEs: "Mentoría 1:1",
    descriptionEn: "Personalized coaching with expert mentors",
    descriptionEs: "Coaching personalizado con mentores expertos",
    features: {
      en: ["Personal mentor", "Custom trading plan", "Weekly 1:1 calls", "Priority support", "All Skool + Discord benefits"],
      es: ["Mentor personal", "Plan de trading personalizado", "Llamadas 1:1 semanales", "Soporte prioritario", "Todos los beneficios de Skool + Discord"]
    }
  }
];

const ServicesPage = () => {
  const { language } = useLanguage();
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (priceId: string) => {
    if (!email) {
      toast.error(language === 'es' ? "Por favor ingresa tu email" : "Please enter your email");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error(language === 'es' ? "Email inválido" : "Invalid email");
      return;
    }

    setLoading(true);
    setSelectedService(priceId);

    try {
      const { data, error } = await supabase.functions.invoke('create-checkout', {
        body: { priceId, email }
      });

      if (error) throw error;
      if (data?.url) {
        window.open(data.url, '_blank');
      }
    } catch (error) {
      console.error("Checkout error:", error);
      toast.error(language === 'es' ? "Error al procesar. Intenta de nuevo." : "Error processing. Please try again.");
    } finally {
      setLoading(false);
      setSelectedService(null);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-6 py-24 max-w-6xl">
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'es' ? 'Volver al Inicio' : 'Back to Home'}
        </Link>

        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            {language === 'es' ? 'Elige Tu Plan' : 'Choose Your Plan'}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {language === 'es' 
              ? 'Únete a la comunidad True Edge y comienza tu camino hacia el trading profesional'
              : 'Join the True Edge community and start your path to professional trading'}
          </p>
        </div>

        {/* Email Input */}
        <div className="max-w-md mx-auto mb-12">
          <Label htmlFor="email" className="text-foreground mb-2 block">
            {language === 'es' ? 'Tu Email' : 'Your Email'}
          </Label>
          <Input
            id="email"
            type="email"
            placeholder={language === 'es' ? 'correo@ejemplo.com' : 'email@example.com'}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-card border-border"
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <Card 
              key={service.id}
              className={`bg-card border-border hover:border-primary/50 transition-all duration-300 relative ${
                service.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                  {language === 'es' ? 'Más Popular' : 'Most Popular'}
                </div>
              )}
              
              <CardHeader className="text-center pt-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-serif text-foreground">
                  {language === 'es' ? service.titleEs : service.titleEn}
                </CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-foreground">${service.price}</span>
                  <span className="text-muted-foreground">/{language === 'es' ? 'mes' : 'mo'}</span>
                </div>
              </CardHeader>
              
              <CardContent className="pb-8">
                <p className="text-muted-foreground text-center mb-6">
                  {language === 'es' ? service.descriptionEs : service.descriptionEn}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {(language === 'es' ? service.features.es : service.features.en).map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <Button
                  onClick={() => handleCheckout(service.priceId)}
                  disabled={loading}
                  className="w-full bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white"
                  size="lg"
                >
                  {loading && selectedService === service.priceId
                    ? (language === 'es' ? 'Procesando...' : 'Processing...')
                    : (language === 'es' ? 'Suscribirse' : 'Subscribe')}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ServicesPage;
