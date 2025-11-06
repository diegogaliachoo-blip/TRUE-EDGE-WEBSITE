import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Target, BookOpen, Users, ArrowRight, Sparkles } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
const features = [{
  icon: TrendingUp,
  titleKey: "academy.feature1.title",
  descriptionKey: "academy.feature1.description"
}, {
  icon: Target,
  titleKey: "academy.feature2.title",
  descriptionKey: "academy.feature2.description"
}, {
  icon: BookOpen,
  titleKey: "academy.feature3.title",
  descriptionKey: "academy.feature3.description"
}, {
  icon: Users,
  titleKey: "academy.feature4.title",
  descriptionKey: "academy.feature4.description"
}];
const Academy = () => {
  const { t } = useLanguage();
  
  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };
  
  return <section id="academy" className="py-24 bg-gradient-to-b from-card/30 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-foreground mb-4 py-0 mx-0 px-0">
            {t('academy.section.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed mx-[350px]">
            {t('academy.section.subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <Card className="bg-gradient-card border-primary/30 shadow-glow">
            <CardContent className="p-8 md:p-12">
              <p className="text-lg text-foreground/90 leading-relaxed">
                {t('academy.intro.p1')}
              </p>
              <p className="text-lg text-foreground/90 leading-relaxed mt-4">
                {t('academy.intro.p2')}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {t(feature.descriptionKey)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>

        <div className="flex flex-col gap-6 justify-center items-center pt-16">
          <Badge className="bg-primary/20 text-primary border-primary/50 px-6 py-3 text-base md:text-lg animate-pulse">
            <Sparkles className="w-5 h-5 mr-2" />
            50% OFF Inauguration Special - Limited Time Only!
          </Badge>
          
          <Button onClick={scrollToContact} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg group shadow-glow animate-glow">
            Join Now
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>;
};
export default Academy;