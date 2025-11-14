import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import article2Image from "@/assets/article-2-greeks.png";
import article3Image from "@/assets/article-3-strategies.png";

const Insights = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const insights = [
    {
      id: 1,
      title: t('insights.article1.title'),
      excerpt: t('insights.article1.description'),
      date: "2025-10-29",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop",
    },
    {
      id: 2,
      title: t('insights.article2.title'),
      excerpt: t('insights.article2.description'),
      date: "2025-10-29",
      image: article2Image,
    },
    {
      id: 3,
      title: t('insights.article3.title'),
      excerpt: t('insights.article3.description'),
      date: "2025-10-29",
      image: article3Image,
    },
    {
      id: 4,
      title: t('insights.article4.title'),
      excerpt: t('insights.article4.description'),
      date: "2025-10-29",
      image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?w=800&h=400&fit=crop",
    },
    {
      id: 5,
      title: t('insights.article5.title'),
      excerpt: t('insights.article5.description'),
      date: "2025-10-10",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
    },
    {
      id: 6,
      title: t('insights.article6.title'),
      excerpt: t('insights.article6.description'),
      date: "2025-10-08",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&h=400&fit=crop",
    },
  ];
  
  return (
    <section id="insights" className="py-12 bg-gradient-to-b from-background to-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-8 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">
            {t('insights.title')}
          </h2>
          <p className="text-base text-muted-foreground max-w-2xl mx-auto">
            {t('insights.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insights.map((insight, index) => (
            <Card
              key={insight.id}
              onClick={() => navigate(`/article/${insight.id}`)}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-glow group overflow-hidden cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                </div>
              </CardHeader>
              
              <CardContent className="p-6">
                <div className="flex items-center text-muted-foreground text-sm mb-3">
                  <Calendar size={14} className="mr-2" />
                  {new Date(insight.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                
                <h3 className="text-xl font-display font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {insight.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {insight.excerpt}
                </p>
              </CardContent>
              
              <CardFooter className="px-6 pb-6">
                <Button
                  variant="ghost"
                  onClick={() => navigate(`/article/${insight.id}`)}
                  className="text-primary hover:text-primary/80 hover:bg-primary/10 p-0 group/btn"
                >
                  {t('insights.readMore')}
                  <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
