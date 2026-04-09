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
  const { t, language } = useLanguage();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      toast({ title: "Missing Information", description: "Please fill in your name and email.", variant: "destructive" });
      return;
    }
    try {
      const { error } = await supabase.functions.invoke('send-contact-email', {
        body: { name: formData.name, email: formData.email, message: formData.message },
      });
      if (error) throw error;
      toast({ title: "Message Sent!", description: "Thank you for your interest. We'll be in touch soon." });
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error('Error sending message:', error);
      toast({ title: "Error", description: "Failed to send message. Please try again.", variant: "destructive" });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) {
      toast({ title: "Missing Email", description: "Please enter your email address.", variant: "destructive" });
      return;
    }
    try {
      const { error } = await supabase.functions.invoke('send-newsletter-subscription', {
        body: { email: newsletterEmail },
      });
      if (error) throw error;
      toast({ title: "Subscribed!", description: "You've been added to our weekly newsletter." });
      setNewsletterEmail("");
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      toast({ title: "Error", description: "Failed to subscribe. Please try again.", variant: "destructive" });
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        {/* Section header */}
        <div className="text-center mb-10">
          <span className="section-label">
            {language === 'es' ? 'Contacto' : 'Get in Touch'}
          </span>
          <h2 className="text-2xl md:text-4xl font-display font-semibold text-foreground mt-3 mb-2">
            {t('contact.title')}
          </h2>
          <div className="gold-rule" />
          <p className="text-sm text-muted-foreground mt-4">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Contact form */}
          <Card className="bg-card border-border/50">
            <CardContent className="p-5 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="hidden md:block space-y-2">
                  <Label htmlFor="name" className="text-foreground text-xs tracking-[0.1em] uppercase">{t('contact.name')} *</Label>
                  <Input id="name" type="text" placeholder={t('contact.name')} value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-background border-border focus:border-primary" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground text-xs tracking-[0.1em] uppercase">{t('contact.email')} *</Label>
                  <Input id="email" type="email" placeholder={t('contact.email')} value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="bg-background border-border focus:border-primary h-10" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground text-xs tracking-[0.1em] uppercase">{t('contact.message')}</Label>
                  <Textarea id="message" placeholder={t('contact.messagePlaceholder')} value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="bg-background border-border focus:border-primary min-h-[100px]" rows={4} />
                </div>
                <Button type="submit" variant="cool" className="w-full py-5 text-sm tracking-[0.1em] uppercase group">
                  {t('contact.send')}
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button type="button" variant="cool" className="w-full py-5 text-sm tracking-[0.1em] uppercase" asChild>
                  <a href="https://calendly.com/truedgeacademy/30min" target="_blank" rel="noopener noreferrer">
                    {t('contact.bookCall')}
                  </a>
                </Button>
              </form>

              <div className="mt-8 pt-6 border-t border-border/30">
                <p className="text-center text-muted-foreground text-xs mb-4">{t('contact.social')}</p>
                <div className="flex justify-center gap-4">
                  {[
                    { href: "https://www.linkedin.com/in/diego-l%C3%B3pez-galiacho-9a850526b/", icon: Linkedin, label: "LinkedIn" },
                    { href: "https://www.instagram.com/tradingthedge?igsh=NTc4MTIwNjQ2YQ%3D%3D&utm_source=qr", icon: Instagram, label: "Instagram" },
                    { href: "https://x.com/Diegofx_10", icon: Twitter, label: "X" },
                    { href: "https://www.youtube.com/@TrueEdgeInsights", icon: Youtube, label: "YouTube" },
                    { href: "https://t.me/+Jw_qsew2qfBkZjQ0", icon: Send, label: "Telegram" },
                  ].map(({ href, icon: Icon, label }) => (
                    <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-muted-foreground/40 hover:text-primary transition-colors p-2" aria-label={label}>
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Newsletter */}
          <Card className="bg-card border-border/50">
            <CardContent className="p-5 md:p-10">
              <div className="text-center mb-6">
                <h3 className="text-lg md:text-2xl font-display font-semibold text-foreground mb-2">
                  {t('contact.newsletter.title')}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {t('contact.newsletter.description')}
                </p>
              </div>
              <form onSubmit={handleNewsletterSubmit} className="space-y-5">
                <div className="space-y-2">
                  <Label htmlFor="newsletter-email" className="text-foreground text-xs tracking-[0.1em] uppercase">{t('contact.newsletter.email')} *</Label>
                  <Input id="newsletter-email" type="email" placeholder={t('contact.newsletter.email')} value={newsletterEmail} onChange={(e) => setNewsletterEmail(e.target.value)} className="bg-background border-border focus:border-primary h-10" required />
                </div>
                <Button type="submit" variant="cool" className="w-full py-5 text-sm tracking-[0.1em] uppercase group">
                  {t('contact.newsletter.subscribe')}
                  <Mail className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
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
