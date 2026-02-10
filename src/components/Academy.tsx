import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, Target, BookOpen, Users, ArrowRight, Play } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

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
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  
  return <section id="academy" className="py-16 bg-gradient-to-b from-card/30 to-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3 py-0 mx-0 px-0">
            {t('academy.section.title')}
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed mx-auto">
            {t('academy.section.subtitle')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-8">
          <Card className="bg-gradient-card border-primary/30 shadow-glow">
            <CardContent className="p-6 md:p-8">
              <p className="text-sm text-foreground/90 leading-relaxed">
                {t('academy.intro.p1')}
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed mt-3">
                {t('academy.intro.p2')}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group" style={{
          animationDelay: `${index * 0.1}s`
        }}>
              <CardContent className="p-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-display font-semibold text-foreground mb-2">
                      {t(feature.titleKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(feature.descriptionKey)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>)}
        </div>

        <div className="flex flex-col gap-3 justify-center items-center pt-8">
          <Button onClick={() => navigate('/services')} size="lg" className="bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white px-6 py-4 text-base group shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg">
            {language === 'es' ? 'Únete Ya' : 'Join Now'}
            <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button onClick={() => {
            const element = document.querySelector("#our-work");
            if (element) {
              element.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }} size="lg" className="bg-[#1e9bf0] hover:bg-[#3aa8f3] text-white px-6 py-4 text-base group shadow-lg hover:shadow-xl transition-all duration-300 rounded-lg">
            {language === 'es' ? 'Mira Cómo Operamos' : 'See How We Trade'}
            <Play className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>;
};
export default Academy;