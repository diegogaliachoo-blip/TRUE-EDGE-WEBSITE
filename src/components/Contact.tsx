import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Linkedin, Instagram, Twitter, Send, Mail, Youtube } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";

const Contact = () => {
  const { toast } = useToast();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email) {
      toast({
        title: "Missing Information",
        description: "Please fill in your name and email.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Call the edge function to send email
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
      });

      if (error) throw error;

      toast({
        title: "Message Sent!",
        description: "Thank you for your interest. We'll be in touch soon.",
      });
      
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newsletterEmail) {
      toast({
        title: "Missing Email",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    try {
      // Call the edge function to send newsletter subscription email
      const { error } = await supabase.functions.invoke('send-newsletter-subscription', {
        body: {
          email: newsletterEmail,
        },
      });

      if (error) throw error;

      toast({
        title: "Subscribed!",
        description: "You've been added to our weekly newsletter.",
      });
      
      setNewsletterEmail("");
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <section id="contact" className="py-8 md:py-12 bg-gradient-to-b from-card/30 to-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-6 md:mb-8 animate-fade-in">
          <h2 className="text-2xl md:text-4xl font-display font-bold text-foreground mb-2 md:mb-3">
            {t('contact.title')}
          </h2>
          <p className="text-sm md:text-base text-muted-foreground">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-4 md:gap-6">
          <Card className="bg-gradient-card border-primary/30 shadow-glow">
            <CardContent className="p-5 md:p-12">
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                {/* Name field — hidden on mobile */}
                <div className="hidden md:block space-y-2">
                  <Label htmlFor="name" className="text-foreground">
                    {t('contact.name')} *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={t('contact.name')}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-background border-border focus:border-primary"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground text-sm">
                    {t('contact.email')} *
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={t('contact.email')}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-background border-border focus:border-primary h-10"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground text-sm">
                    {t('contact.message')}
                  </Label>
                  <Textarea
                    id="message"
                    placeholder={t('contact.messagePlaceholder')}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-background border-border focus:border-primary min-h-[80px] md:min-h-[120px]"
                    rows={3}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 md:py-6 text-sm md:text-lg group shadow-glow"
                >
                  {t('contact.send')}
                  <Send className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Button
                  type="button"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 md:py-6 text-sm md:text-lg mt-2 md:mt-4 shadow-glow"
                  asChild
                >
                  <a
                    href="https://calendly.com/truedgeacademy/30min"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t('contact.bookCall')}
                  </a>
                </Button>
              </form>

              <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-border">
                <p className="text-center text-muted-foreground text-sm mb-4 md:mb-6">
                  {t('contact.social')}
                </p>
                
                <div className="flex justify-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary/50 hover:bg-primary/10 hover:border-primary w-12 h-12"
                    asChild
                  >
                    <a
                      href="https://www.linkedin.com/in/diego-l%C3%B3pez-galiacho-9a850526b/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary/50 hover:bg-primary/10 hover:border-primary w-12 h-12"
                    asChild
                  >
                    <a
                      href="https://www.instagram.com/tradingthedge?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Instagram"
                    >
                      <Instagram className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary/50 hover:bg-primary/10 hover:border-primary w-12 h-12"
                    asChild
                  >
                    <a
                      href="https://x.com/Diegofx_10"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X (Twitter)"
                    >
                      <Twitter className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary/50 hover:bg-primary/10 hover:border-primary w-12 h-12"
                    asChild
                  >
                    <a
                      href="https://www.youtube.com/@TrueEdgeInsights"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="YouTube"
                    >
                      <Youtube className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                    </a>
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-primary/50 hover:bg-primary/10 hover:border-primary w-12 h-12"
                    asChild
                  >
                    <a
                      href="https://t.me/+Jw_qsew2qfBkZjQ0"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Telegram"
                    >
                      <Send className="h-5 w-5 text-foreground hover:text-primary transition-colors" />
                    </a>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-primary/30 shadow-glow">
            <CardContent className="p-5 md:p-12">
              <div className="text-center mb-4 md:mb-6">
                <h3 className="text-xl md:text-3xl font-display font-bold text-foreground mb-2 md:mb-3">
                  {t('contact.newsletter.title')}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {t('contact.newsletter.description')}
                </p>
              </div>

              <form onSubmit={handleNewsletterSubmit} className="space-y-4 md:space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="newsletter-email" className="text-foreground text-sm">
                    {t('contact.newsletter.email')} *
                  </Label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    placeholder={t('contact.newsletter.email')}
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="bg-background border-border focus:border-primary h-10"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-4 md:py-6 text-sm md:text-lg group shadow-glow"
                >
                  {t('contact.newsletter.subscribe')}
                  <Mail className="ml-2 h-4 w-4 md:h-5 md:w-5 group-hover:scale-110 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
