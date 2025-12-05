import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const PaymentSuccess = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="container mx-auto px-6 py-24 max-w-2xl text-center">
        <div className="bg-card border border-border rounded-2xl p-12">
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            {language === 'es' ? '¡Pago Exitoso!' : 'Payment Successful!'}
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8">
            {language === 'es' 
              ? 'Gracias por unirte a True Edge Academy. Recibirás un email con los detalles de acceso en breve.'
              : 'Thank you for joining True Edge Academy. You will receive an email with access details shortly.'}
          </p>
          
          <Link to="/">
            <Button className="bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white" size="lg">
              {language === 'es' ? 'Volver al Inicio' : 'Back to Home'}
            </Button>
          </Link>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default PaymentSuccess;
