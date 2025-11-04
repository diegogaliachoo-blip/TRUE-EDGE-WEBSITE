import React, { createContext, useContext, useState } from 'react';

type Language = 'es' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('es');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

const translations: Record<Language, Record<string, string>> = {
  es: {
    // Navigation
    'nav.home': 'Inicio',
    'nav.insights': 'True Edge Insights',
    'nav.academy': 'Academia',
    'nav.about': 'Sobre Mí',
    'nav.contact': 'Contacto',
    
    // Hero
    'hero.title': 'TRUE EDGE ACADEMY',
    'hero.subtitle': 'Domina las Opciones | Decodifica el Flujo',
    'hero.description': 'Especialízate en el trading de opciones con True Edge Academy. Aprende a obtener ganancias en mercados alcistas, bajistas y estancados a través de estrategias avanzadas. Comprende cómo leer el flujo de opciones inusual, detectar el volumen institucional y operar con confianza basada en datos.',
    'hero.cta': 'Únete Ahora',
    
    // About
    'about.title': 'Sobre Mí',
    'about.name': 'Diego Galiacho',
    'about.p1': 'Comencé mi trayectoria estudiando finanzas en la Universidad Complutense de Madrid, donde mi pasión por los mercados se convirtió en una verdadera obsesión por entender cómo funcionan los mercados y cómo obtener beneficios de ellos. Más tarde, tomé la decisión de mudarme a Silicon Valley para continuar mis estudios y llevar mi carrera al siguiente nivel.',
    'about.p2': 'Durante el verano pasado, tuve una pasantía en una de las principales empresas de gestión de activos de España, donde fortalecí mis habilidades de investigación de acciones y reforcé mi conocimiento de Bloomberg, una de las herramientas esenciales que utilizamos para analizar y filtrar flujos inusuales en los mercados.',
    'about.p3': 'Después de experimentar con diferentes estrategias en forex y criptomonedas, descubrí que mi verdadera ventaja estaba en el mercado de opciones. Con el tiempo, refiné un enfoque que combina el trading a corto y mediano plazo con estrategias de opciones, lo que me permite encontrar oportunidades y mantenerme rentable en cualquier condición del mercado.',
    'about.p4': 'A través de True Edge Academy, mi objetivo es ayudar a mis estudiantes a encontrar su propia ventaja, dominando el trading de opciones, entendiendo la actividad de volumen inusual y aprendiendo a construir un marco de trading consistente y de alta probabilidad. Porque con el conocimiento y la mentalidad adecuados, cada mercado puede convertirse en una oportunidad.',
    'about.certifications': 'Certificaciones',
    
    // Contact
    'contact.title': 'Contáctame',
    'contact.subtitle': '¿Listo para obtener la ventaja? Ponte en contacto.',
    'contact.name': 'Nombre',
    'contact.email': 'Correo Electrónico',
    'contact.message': 'Tu Mensaje',
    'contact.messagePlaceholder': 'Comparte tus preguntas o dudas...',
    'contact.send': 'Enviar Mensaje',
    'contact.bookCall': 'Reserva una Llamada con Nuestro Equipo',
    'contact.social': 'Conéctate conmigo en redes sociales',
    'contact.newsletter.title': 'Suscríbete a Nuestro Newsletter',
    'contact.newsletter.description': 'Recibe insights semanales incluyendo informes macro, las mejores oportunidades en el mercado de opciones y un resumen de los destacados de la semana pasada de la comunidad.',
    'contact.newsletter.email': 'Dirección de Correo Electrónico',
    'contact.newsletter.subscribe': 'Suscribirse al Newsletter',
    
    // Academy
    'academy.title': 'True Edge Academy',
    'academy.subtitle': 'Tu camino hacia el dominio del trading de opciones',
    'academy.description': 'Únete a nuestra comunidad exclusiva en Skool donde los traders aprenden, crecen y tienen éxito juntos. Obtén acceso a educación profesional, análisis diario del mercado y señales de trading en tiempo real.',
    'academy.feature1.title': 'Educación Integral',
    'academy.feature1.description': 'Domina las opciones de la A a la Z con nuestro plan de estudios estructurado',
    'academy.feature2.title': 'Análisis Diario del Mercado',
    'academy.feature2.description': 'Perspectivas diarias del mercado y oportunidades compartidas por traders expertos',
    'academy.feature3.title': 'Señales de Trading en Tiempo Real',
    'academy.feature3.description': 'Recibe alertas de trading oportunas basadas en análisis de flujo inusual',
    'academy.feature4.title': 'Comunidad Privada de Discord',
    'academy.feature4.description': 'Conecta con traders de ideas afines en nuestro servidor exclusivo de Discord',
    'academy.cta': 'Únete a la Academia',
    
    // Insights
    'insights.title': 'True Edge Insights',
    'insights.subtitle': 'Conocimientos de expertos para elevar tu trading',
    'insights.article1.title': 'Entendiendo las Opciones Call y Put',
    'insights.article1.description': 'Domina los fundamentos del trading de opciones y cómo utilizar calls y puts de manera efectiva.',
    'insights.article2.title': 'Decodificando las Greeks de Opciones',
    'insights.article2.description': 'Aprende cómo Delta, Gamma, Theta y Vega afectan el precio de las opciones y las decisiones de trading.',
    'insights.article3.title': 'Estrategias Esenciales de Opciones',
    'insights.article3.description': 'Domina estrategias clave incluyendo covered calls, put spreads y más configuraciones avanzadas.',
    'insights.article4.title': 'Cómo Funciona True Edge Academy',
    'insights.article4.description': 'Descubre nuestro ecosistema de aprendizaje completo y cómo podemos ayudarte a convertirte en un trader informado.',
    'insights.readMore': 'Leer Más',
    
    // Our Work
    'ourwork.title': 'Nuestro Trabajo',
    'ourwork.subtitle': 'Resultados reales de nuestra comunidad de trading',
    
    // Portfolio Performance
    'portfolio.title': 'Rendimiento del Portafolio',
    'portfolio.subtitle': 'Rastreando nuestro éxito en los mercados',
    'portfolio.totalReturn': 'Retorno Total',
    'portfolio.winRate': 'Tasa de Éxito',
    'portfolio.sharpeRatio': 'Ratio de Sharpe',
    'portfolio.maxDrawdown': 'Drawdown Máximo',
    'portfolio.note': 'Basado en operaciones reales ejecutadas por nuestra comunidad',
    
    // Footer
    'footer.description': 'Empoderando a los traders con educación profesional de opciones y análisis de flujo institucional.',
    'footer.quickLinks': 'Enlaces Rápidos',
    'footer.legal': 'Legal',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.disclaimer': 'Descargo de Responsabilidad',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.risk': 'El trading implica riesgos. El rendimiento pasado no garantiza resultados futuros.',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.insights': 'True Edge Insights',
    'nav.academy': 'Academy',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'TRUE EDGE ACADEMY',
    'hero.subtitle': 'Master Options | Decode Flow',
    'hero.description': 'Specialize in options trading with True Edge Academy. Learn to profit in bullish, bearish, and stagnant markets through advanced strategies. Understand how to read unusual options flow, detect institutional volume, and trade with data-driven confidence.',
    'hero.cta': 'Join Now',
    
    // About
    'about.title': 'About Me',
    'about.name': 'Diego Galiacho',
    'about.p1': 'I started my journey studying finance at the Complutense University of Madrid, where my passion for markets turned into a real obsession to understand how markets work and how to profit from them. Later, I made the decision to move to Silicon Valley to continue my studies and take my career to the next level.',
    'about.p2': 'During this last summer, I had an internship at one of the leading asset management firms in Spain, where I strengthened my equity research skills and reinforced my Bloomberg knowledge—one of the essential tools we use for analyzing and filtering unusual flow in the markets.',
    'about.p3': 'After experimenting with different strategies in forex and crypto, I discovered that my true edge was in the options market. Over time, I refined an approach that blends short-term and mid-term trading with options strategies, allowing me to find opportunities and stay profitable in any market condition.',
    'about.p4': 'Through True Edge Academy, my goal is to help my students find their own edge, mastering options trading, understanding unusual volume activity, and learning how to build a consistent, high-probability trading framework. Because with the right knowledge and mindset, every market can become an opportunity.',
    'about.certifications': 'Certifications',
    
    // Contact
    'contact.title': 'Contact Me',
    'contact.subtitle': 'Ready to gain the edge? Get in touch.',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Your Message',
    'contact.messagePlaceholder': 'Share your questions or doubts...',
    'contact.send': 'Send Message',
    'contact.bookCall': 'Book a Call with Our Team',
    'contact.social': 'Connect with me on social media',
    'contact.newsletter.title': 'Subscribe to Our Newsletter',
    'contact.newsletter.description': 'Get weekly insights including macro reports, the best opportunities in the options market, and a recap of last week\'s community highlights.',
    'contact.newsletter.email': 'Email Address',
    'contact.newsletter.subscribe': 'Subscribe to Newsletter',
    
    // Academy
    'academy.title': 'True Edge Academy',
    'academy.subtitle': 'Your Path to Options Trading Mastery',
    'academy.description': 'Join our exclusive Skool community where traders learn, grow, and succeed together. Get access to professional education, daily market analysis, and real-time trading signals.',
    'academy.feature1.title': 'Comprehensive Education',
    'academy.feature1.description': 'Master options from A to Z with our structured curriculum',
    'academy.feature2.title': 'Daily Market Analysis',
    'academy.feature2.description': 'Daily market insights and opportunities shared by expert traders',
    'academy.feature3.title': 'Real-Time Trading Signals',
    'academy.feature3.description': 'Receive timely trading alerts based on unusual flow analysis',
    'academy.feature4.title': 'Private Discord Community',
    'academy.feature4.description': 'Connect with like-minded traders in our exclusive Discord server',
    'academy.cta': 'Join the Academy',
    
    // Insights
    'insights.title': 'True Edge Insights',
    'insights.subtitle': 'Expert knowledge to elevate your trading',
    'insights.article1.title': 'Understanding Call and Put Options',
    'insights.article1.description': 'Master the fundamentals of options trading and how to use calls and puts effectively.',
    'insights.article2.title': 'Decoding the Options Greeks',
    'insights.article2.description': 'Learn how Delta, Gamma, Theta, and Vega affect option pricing and trading decisions.',
    'insights.article3.title': 'Essential Options Strategies',
    'insights.article3.description': 'Master key strategies including covered calls, put spreads, and more advanced setups.',
    'insights.article4.title': 'How True Edge Academy Works',
    'insights.article4.description': 'Discover our complete learning ecosystem and how we can help you become an informed trader.',
    'insights.readMore': 'Read More',
    
    // Our Work
    'ourwork.title': 'Our Work',
    'ourwork.subtitle': 'Real results from our trading community',
    
    // Portfolio Performance
    'portfolio.title': 'Portfolio Performance',
    'portfolio.subtitle': 'Tracking our success in the markets',
    'portfolio.totalReturn': 'Total Return',
    'portfolio.winRate': 'Win Rate',
    'portfolio.sharpeRatio': 'Sharpe Ratio',
    'portfolio.maxDrawdown': 'Max Drawdown',
    'portfolio.note': 'Based on real trades executed by our community',
    
    // Footer
    'footer.description': 'Empowering traders with professional options education and institutional flow analysis.',
    'footer.quickLinks': 'Quick Links',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.disclaimer': 'Disclaimer',
    'footer.rights': 'All rights reserved.',
    'footer.risk': 'Trading involves risk. Past performance does not guarantee future results.',
  }
};
