import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MessageCircle, UserCheck, ArrowLeft, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

// NOTA: Guardar para cuando el plan sea de pago
// const DISCORD_PRICE_ID = "price_1SaqSf9zjHapEJqJAb0h4PBh";
// const DISCORD_PRICE = 50;

const SERVICES = [
  {
    id: "discord",
    icon: MessageCircle,
    priceId: null, // Temporalmente gratis
    price: null, // Temporalmente gratis
    titleEn: "Discord Community",
    titleEs: "Comunidad Discord",
    descriptionEn: "Daily signals, analysis, and live Q&A from analysts",
    descriptionEs: "Señales diarias, análisis y Q&A en vivo con analistas",
    features: {
      en: ["Daily market signals", "Real-time analysis", "Live Q&A sessions", "Community chat", "Webinars", "Educational content: books and videos"],
      es: ["Señales diarias del mercado", "Análisis en tiempo real", "Sesiones Q&A en vivo", "Chat comunitario", "Webinars", "Contenido educativo: libros y videos"]
    },
    isFreeDiscord: true,
    discordLink: "https://discord.gg/gBEMzChrAa"
  },
  {
    id: "mentorship",
    icon: UserCheck,
    priceId: null,
    price: null,
    titleEn: "1:1 Mentorship",
    titleEs: "Mentoría 1:1",
    descriptionEn: "Personalized coaching with expert mentors",
    descriptionEs: "Coaching personalizado con mentores expertos",
    features: {
      en: ["Personal mentor", "Custom trading plan", "Weekly 1:1 calls", "Priority support", "Admission to online events with VC and Global Markets analysts", "Webinars", "All Discord benefits"],
      es: ["Mentor personal", "Plan de trading personalizado", "Llamadas 1:1 semanales", "Soporte prioritario", "Admisión en eventos online con analistas de Venture Capital y Global Markets", "Webinars", "Todos los beneficios de Discord"]
    },
    isContact: true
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
      
      <main className="container mx-auto px-6 pt-44 pb-24 max-w-6xl">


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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {SERVICES.map((service) => (
            <Card 
              key={service.id}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 relative"
>
              
              <CardHeader className="text-center pt-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl font-serif text-foreground">
                  {language === 'es' ? service.titleEs : service.titleEn}
                </CardTitle>
{service.isFreeDiscord && (
                  <div className="mt-4">
                    <span className="text-lg font-semibold text-primary">
                      {language === 'es' ? '¡Gratis temporalmente!' : 'Temporarily Free!'}
                    </span>
                    <p className="text-sm text-muted-foreground mt-2 max-w-xs mx-auto">
                      {language === 'es' 
                        ? 'Únete ya y recibe un descuento vitalicio cuando el plan sea de pago' 
                        : 'Join now and get a lifetime discount when the plan becomes paid'}
                    </p>
                  </div>
                )}
                {service.price !== null && (
                  <div className="mt-4">
                    <span className="text-4xl font-bold text-foreground">${service.price}</span>
                    <span className="text-muted-foreground">/{language === 'es' ? 'mes' : 'mo'}</span>
                  </div>
                )}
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
                
{service.isContact ? (
                  <Button
                    onClick={() => window.open('https://calendly.com/truedgeacademy/30min', '_blank')}
                    className="w-full bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white"
                    size="lg"
                  >
                    {language === 'es' ? 'Contactar' : 'Contact'}
                  </Button>
                ) : service.isFreeDiscord ? (
                  <Button
                    onClick={() => window.open(service.discordLink, '_blank')}
                    className="w-full bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white"
                    size="lg"
                  >
                    {language === 'es' ? 'Unirse Gratis' : 'Join Free'}
                  </Button>
                ) : (
                  /* NOTA: Código de pago guardado para cuando el plan sea de pago
                  <Button
                    onClick={() => handleCheckout(service.priceId!)}
                    disabled={loading}
                    className="w-full bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white"
                    size="lg"
                  >
                    {loading && selectedService === service.priceId
                      ? (language === 'es' ? 'Procesando...' : 'Processing...')
                      : (language === 'es' ? 'Suscribirse' : 'Subscribe')}
                  </Button>
                  */
                  <Button
                    onClick={() => handleCheckout(service.priceId!)}
                    disabled={loading}
                    className="w-full bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white"
                    size="lg"
                  >
                    {loading && selectedService === service.priceId
                      ? (language === 'es' ? 'Procesando...' : 'Processing...')
                      : (language === 'es' ? 'Suscribirse' : 'Subscribe')}
                  </Button>
                )}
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
