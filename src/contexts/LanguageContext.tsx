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
    'nav.about': 'Sobre Nosotros',
    'nav.services': 'Servicios',
    'nav.contact': 'Contacto',
    
    // Hero
    'hero.title': 'TRUE EDGE ACADEMY',
    'hero.subtitle': 'Domina las Opciones | Decodifica el Flujo',
    'hero.description': 'True Edge Academy se centra en el análisis del volumen inusual en opciones, la lectura del posicionamiento institucional dentro de las cadenas y la construcción de estrategias adaptables a distintos regímenes de mercado, con un enfoque profesional y basado en probabilidad.',
    'hero.cta': 'Únete Ahora',
    
    // About
    'about.title': 'Sobre Nosotros',
    'about.name': 'Diego López-Galiacho',
    'about.p1': 'Comencé mi trayectoria en finanzas estudiando el grado en Administración y Dirección de Empresas en la Universidad Complutense de Madrid, utilizando los mercados como una herramienta práctica para canalizar un interés previo y autodidacta por entender cómo funcionan las compañías, la economía y el comportamiento de las personas. Más que un punto de partida, los estudios fueron un marco estructurado para profundizar y monetizar esa curiosidad natural.',
    'about.p2': 'Con el objetivo de especializarme en mercados financieros, me trasladé posteriormente a Palo Alto, en Silicon Valley, donde actualmente curso un major en Finanzas, ampliando mi formación en análisis, inversión y gestión de carteras en un entorno altamente profesional, enfocado principalmente en operativas intradía en futuros y opciones y en una inversión de largo plazo en el mercado de compraventa de acciones tradicional.',
    'about.p3': 'Durante esta etapa realicé prácticas en una de las principales firmas de gestión de activos en España, donde adquiero experiencia en análisis de renta variable tanto técnico como fundamental, procesos de trading institucional, mecánica de mercado y funcionamiento de la gestión de activos profesional. Paralelamente soy candidato al CFA Nivel 1.',
    'about.p5': 'Tras experimentar con distintas estrategias en forex y compraventa tradicional de acciones, entendí que la verdadera ventaja no estaba en predecir el mercado, sino en observar cómo determinados participantes con mejor información se posicionan a través de derivados, especialmente opciones, y en combinar ese análisis con una estrategia rigurosa de valoración fundamental, tanto a nivel micro como macro, junto con análisis técnico del propio precio y de la estructura del mercado. Con el tiempo, aprendí a identificar estos flujos, separar señal de ruido y centrarme en el posicionamiento realmente relevante. A partir de esta experiencia, desarrollé un enfoque basado en el análisis de volumen inusual, estructura de mercado, posicionamiento institucional y contexto macroeconómico, utilizando futuros y opciones como principales herramientas de análisis y ejecución.',
    'about.p6': 'A través de True Edge Academy, mi objetivo es acercar el trading institucional al trader retail, poniendo a su alcance metodologías, marcos de análisis y herramientas que utilizan muchos operadores profesionales. La visión es construir la mayor comunidad de divulgación especializada en opciones y derivados en España, basada en datos, rigor analítico y aplicación práctica.',
    'about.enrique.p1': 'Graduado en Economía y con más de ocho años de experiencia en los mercados financieros, opera de forma consistente con capital propio y desarrolla su actividad como analista financiero freelance, con un enfoque eminentemente práctico y orientado a la toma de decisiones basada en datos reales de mercado.',
    'about.enrique.p2': 'Durante los últimos años, se ha especializado de manera intensiva en los mercados de derivados financieros, profundizando en su estructura, dinámica y en el comportamiento del flujo de órdenes. La detección de volúmenes inusuales y el desarrollo de estrategias multileg con opciones constituyen pilares fundamentales de su operativa.',
    'about.enrique.p3': 'Complementa su perfil analítico con el diseño y programación de estudios estadísticos aplicados a los mercados financieros, orientados a optimizar las entradas, la gestión del riesgo y la ejecución operativa en distintos productos.',
    'about.enrique.p4': 'Su trabajo se centra en transformar datos complejos en herramientas claras y accionables, combinando análisis cuantitativo, experiencia de mercado y una visión estratégica enfocada a la eficiencia, la disciplina operativa y la mejora continua de los resultados.',
    'about.enrique.p5': 'Al finalizar este año su formación universitaria, tiene previsto especializarse mediante un máster en derivados financieros, reforzando su compromiso con una formación avanzada y una actualización constante en los mercados.',
    'about.certifications': 'Certificaciones',
    
    // Contact
    'contact.title': 'Contacta con nosotros',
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
    'academy.section.title': 'Educación',
    'academy.section.subtitle': 'Domina las Opciones',
    'academy.intro.p1': 'True Edge Academy es el lugar donde aprenderás a dominar el trading de opciones — uno de los derivados financieros más poderosos que nos permite multiplicar nuestras ganancias. Nuestros analistas comparten señales diarias a través de nuestro canal de Discord, identificando volúmenes inusuales en la cadena de opciones.',
    'academy.intro.p2': 'Unirte a nuestra comunidad te da la verdadera ventaja: comprender dónde se están posicionando las instituciones y qué saben ellas que los demás no.',
    'academy.feature1.title': 'Domina el Trading de Opciones',
    'academy.feature1.description': 'En True Edge Academy aprenderás a entender cómo funcionan realmente las opciones y cómo utilizarlas para generar rentabilidad en cualquier tipo de mercado. Desglosamos cada concepto clave — precios de ejercicio, fechas de vencimiento, volatilidad y los Greeks (Delta, Gamma, Theta, Vega y Rho) — para que comprendas cómo se relacionan entre sí y cómo afectan el valor de una opción. Nuestro objetivo es que adquieras las habilidades necesarias para operar con consistencia, aplicando la estrategia adecuada según el contexto del mercado: alcista, bajista o lateral. Más que aprender teoría, desarrollarás un método adaptable a cualquier entorno.',
    'academy.feature2.title': 'Señales Diarias',
    'academy.feature2.description': 'Accede a las ideas de trading y análisis diarios que nuestros analistas comparten en la comunidad. Detectamos volúmenes inusuales y movimientos institucionales dentro de la cadena de opciones, para que puedas operar con una visión clara y respaldada por datos reales. Cada señal incluye puntos de entrada y salida, niveles de stop-loss y una explicación detallada del razonamiento detrás de cada operación. Así no solo sigues las operaciones: entiendes el porqué de cada decisión.',
    'academy.feature3.title': 'Análisis de Volumen Inusual',
    'academy.feature3.description': 'Aprende a identificar dónde se está moviendo el dinero inteligente. Te enseñamos a utilizar filtros, parámetros y marcos de análisis para detectar operaciones de alto potencial antes que el resto del mercado. Sabrás cómo ajustar tus estrategias en distintos escenarios: publicaciones de resultados, fases de consolidación o sesiones con fuerte momentum. Con esta habilidad, podrás anticiparte a las oportunidades reales, no reaccionar a ellas.',
    'academy.feature4.title': 'Comunidad y Conocimiento Macro',
    'academy.feature4.description': 'Forma parte de una comunidad exclusiva enfocada en el análisis institucional y la visión macroeconómica. Sabemos que los grandes movimientos del mercado se originan en factores macro, por eso ofrecemos informes semanales, webinars en directo y un boletín informativo premium para mantenerte actualizado y preparado. En True Edge Academy no solo aprendes a operar: aprendes a pensar como los traders profesionales.',
    'academy.cta': 'Únete a la Academia',
    
    // Insights
    'insights.title': 'True Edge Insights',
    'insights.subtitle': 'Artículos para entender de forma básica las opciones',
    'insights.article1.title': '¿Qué son las Opciones? Entendiendo los Contratos Call y Put',
    'insights.article1.description': 'Una introducción completa a las opciones, explicando cómo funcionan los contratos Call y Put y cómo los traders los usan para especular o protegerse en los mercados financieros.',
    'insights.article2.title': 'Las Greeks: Dominando el Riesgo y la Sensibilidad en el Trading de Opciones',
    'insights.article2.description': 'Descubre cómo Delta, Gamma, Theta, Vega y Rho definen el comportamiento de tus opciones — y cómo los profesionales los usan para controlar el riesgo y el timing.',
    'insights.article3.title': 'Construyendo una Ventaja: Estrategias Esenciales de Opciones que Todo Trader Debe Conocer',
    'insights.article3.description': 'Explora las estrategias de opciones más efectivas — desde covered calls hasta iron condors — y aprende cuándo aplicar cada una para obtener la máxima ventaja.',
    'insights.article4.title': 'Cómo Funciona True Edge Academy',
    'insights.article4.description': 'Descubre nuestro ecosistema de aprendizaje completo y cómo podemos ayudarte a convertirte en un trader informado.',
    'insights.article5.title': 'Expiración Semanal de Opciones: Maximizando Retornos',
    'insights.article5.description': 'Cómo aprovechar las opciones semanales para entradas y salidas estratégicas. El decaimiento del tiempo trabaja a tu favor cuando conoces los patrones.',
    'insights.article6.title': 'Gestión de Riesgo en el Trading de Opciones',
    'insights.article6.description': 'Principios esenciales de dimensionamiento de posiciones, stop losses y protección del portafolio. La base de la rentabilidad consistente.',
    'insights.readMore': 'Leer Más',
    
    // Our Work
    'ourwork.title': 'Nuestro Trabajo en Acción',
    'ourwork.subtitle': 'Ejemplos reales de análisis y setups que compartimos con nuestra comunidad',
    'ourwork.tradeBreakdown': 'Trades Destacados',
    'ourwork.trade1.title': 'INBX | Anticipando el Catalizador FDA Antes del Mercado',
    'ourwork.trade1.subtitle': 'Catalizador de la FDA dispara la prima +500%',
    'ourwork.trade1.flow': 'Estrategia ejecutada: Call $40 con vencimiento el 21 de noviembre de 2026. Qué pasó: El 10 de noviembre, nuestros analistas detectaron una gran orden de $323K en Inhibrx Biosciences (INBX) con strike en $40, mientras la acción cotizaba cerca de $27. Esto ocurrió un día antes de que la FDA tomara una decisión sobre la terapia clave de la compañía.',
    'ourwork.trade1.outcome': 'Resultado: Al día siguiente, la acción se disparó más del 100%, cerrando en $57.29 tras los resultados positivos del ensayo para Ozekibart. La prima de la opción 40C subió +78.6%, mientras que otros strikes más alejados y con vencimientos cortos alcanzaron retornos superiores al +500%, debido a los beneficios significativos de la terapia en el tratamiento del condrosarcoma, abriendo un mercado multimillonario en oncología rara.',
    'ourwork.trade1.lesson': 'Lección clave: Seguir grandes órdenes antes de eventos regulatorios importantes puede posicionarte para movimientos explosivos en biotech.',
    'ourwork.trade2.title': 'CRML | Anticipando la Aprobación para la Explotación de Tierras Raras',
    'ourwork.trade2.subtitle': 'Posicionamiento institucional antes de un rally masivo',
    'ourwork.trade2.flow': 'Estrategia ejecutada: Strike $10 con vencimiento el 20 de febrero de 2026. Qué pasó: El 2 de octubre, nuestros analistas identificaron una inversión institucional de $233K en Critical Metals (CRML). Se trataba de una posición a largo plazo, un 30% fuera del dinero y con vencimiento en febrero de 2026. Esta apuesta inusualmente agresiva reflejaba convicción temprana sobre un futuro impulso alcista.',
    'ourwork.trade2.outcome': 'Resultado: El 13 de octubre, la administración Trump anunció una inversión significativa en metales estratégicos, confirmando el flujo inusual. La acción cerró en $29 y cerramos nuestra posición el 14 de octubre con un premium de $8.00, logrando un retorno extraordinario del +344.4% sobre las primas.',
    'ourwork.trade2.lesson': 'Lección clave: Observar flujos institucionales grandes y de largo plazo permite anticiparse a catalizadores que mueven significativamente el mercado, obteniendo ventajas antes que el resto de los traders.',
    'ourwork.videoButton': 'Videos de Análisis Clásicos de True Edge',
    
    // Portfolio Performance
    'portfolio.title': 'Portfolio Growth — Operaciones de Octubre de 2025',
    'portfolio.subtitle': 'El portfolio comenzó con $10,000 y se ha apreciado hasta $17,080, reflejando un retorno del 242,5% sobre la prima pagada. Esto demuestra cómo las estrategias de opciones de riesgo definido pueden generar ganancias exponenciales: el único riesgo fue la prima de $2,920, mientras que el resto fue ganancia pura.',
    'portfolio.chartTitle': 'Crecimiento del Portfolio de Riesgo Definido: $10,000 → $17,080 (+242,5% ROI)',
    'portfolio.riskNote': 'El riesgo a la baja estuvo estrictamente limitado a la prima inicial de $2,920, mientras que el potencial de ganancia permaneció ilimitado.',
    
    // Services
    'services.title': 'Servicios',
    'services.subtitle': 'Todo lo que necesitas para dominar el trading de opciones',
    'services.skool.title': 'Comunidad Skool',
    'services.skool.description': 'Accede a nuestra comunidad premium con cursos estructurados, recursos educativos y networking con traders comprometidos.',
    'services.discord.title': 'Canal Discord y Telegram',
    'services.discord.description': 'Recibe señales en tiempo real, alertas de volumen inusual y análisis diario directamente en tu dispositivo.',
    'services.mentorship.title': 'Mentorías 1:1',
    'services.mentorship.description': 'Sesiones personalizadas para acelerar tu progreso y resolver tus dudas específicas de trading.',
    'services.app.title': 'The True Edge App',
    'services.app.subtitle': 'Análisis institucional al alcance de todos',
    'services.app.description': 'Estamos creando una plataforma avanzada que analizará en tiempo real el flujo de opciones, el open interest y la actividad relevante en el mercado de derivados. A través de modelos de IA, la app convertirá estos datos en reportes claros, interpretaciones profesionales y tesis de mercado listas para usar. Una nueva experiencia de análisis institucional, ahora al alcance de todos.',
    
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
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.title': 'TRUE EDGE ACADEMY',
    'hero.subtitle': 'Master Trading with Deep Research Insights',
    'hero.description': 'Specialize in options trading with True Edge Academy. Learn to profit in bullish, bearish, and stagnant markets through advanced strategies. Understand how to read unusual options flow, detect institutional volume, and trade with data-driven confidence.',
    'hero.cta': 'Join Now',
    
    // About
    'about.title': 'About Us',
    'about.name': 'Diego López-Galiacho',
    'about.p1': 'I began my journey in finance studying a degree in Business Administration at the Complutense University of Madrid, using the markets as a practical tool to channel a prior, self-taught interest in understanding how companies, the economy, and human behavior work. More than a starting point, my studies provided a structured framework to deepen and monetize that natural curiosity.',
    'about.p2': 'With the goal of specializing in financial markets, I later moved to Palo Alto, in Silicon Valley, where I am currently pursuing a major in Finance, expanding my training in analysis, investment, and portfolio management in a highly professional environment, primarily focused on intraday futures and options trading and long-term investment in traditional equity markets.',
    'about.p3': 'During this period, I interned at one of Spain\'s leading asset management firms, where I gained experience in both technical and fundamental equity analysis, institutional trading processes, market mechanics, and the workings of professional asset management. In parallel, I am a CFA Level 1 candidate.',
    'about.p5': 'After experimenting with different strategies in forex and traditional equity trading, I understood that the true edge was not in predicting the market, but in observing how certain better-informed participants position themselves through derivatives—especially options—and combining that analysis with a rigorous fundamental valuation strategy at both micro and macro levels, alongside technical analysis of price action and market structure. Over time, I learned to identify these flows, separate signal from noise, and focus on truly relevant positioning. From this experience, I developed an approach based on unusual volume analysis, market structure, institutional positioning, and macroeconomic context, using futures and options as the primary tools for analysis and execution.',
    'about.p6': 'Through True Edge Academy, my goal is to bring institutional trading closer to the retail trader, providing access to the methodologies, analytical frameworks, and tools used by many professional operators. The vision is to build the largest community dedicated to options and derivatives education in Spain, grounded in data, analytical rigor, and practical application.',
    'about.enrique.p1': 'Economics graduate with over eight years of experience in financial markets, consistently trading with personal capital and working as a freelance financial analyst with an eminently practical approach focused on decision-making based on real market data.',
    'about.enrique.p2': 'In recent years, he has intensively specialized in financial derivatives markets, deepening his understanding of their structure, dynamics, and order flow behavior. The detection of unusual volumes and the development of multileg options strategies are fundamental pillars of his trading approach.',
    'about.enrique.p3': 'He complements his analytical profile with the design and programming of statistical studies applied to financial markets, aimed at optimizing entries, risk management, and operational execution across different products.',
    'about.enrique.p4': 'His work focuses on transforming complex data into clear and actionable tools, combining quantitative analysis, market experience, and a strategic vision focused on efficiency, operational discipline, and continuous improvement of results.',
    'about.enrique.p5': 'Upon completing his university education this year, he plans to specialize through a master\'s degree in financial derivatives, reinforcing his commitment to advanced training and constant market knowledge updates.',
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
    'academy.section.title': 'Educational Services',
    'academy.section.subtitle': 'Learn to Master Options Trading',
    'academy.intro.p1': 'True Edge Academy is a place where you\'ll learn to master options trading — one of the most powerful financial derivatives that allows us to multiply our profits. Our analysts share daily signals through our Discord channel, identifying unusual volumes in the options chain.',
    'academy.intro.p2': 'Joining our community gives you the real edge — understanding where institutions are positioning themselves and what they know that others don\'t.',
    'academy.feature1.title': 'Master Options Trading',
    'academy.feature1.description': 'At True Edge Academy, you\'ll learn how options really work and how to use them to generate consistent profitability in any type of market environment. We break down every essential concept — strike prices, expiration dates, volatility, and the Greeks (Delta, Gamma, Theta, Vega, and Rho) — so you understand how they interact and how they influence an option\'s value. Our goal is to equip you with the skills to trade with consistency, applying the right strategy based on market context—bullish, bearish, or sideways. More than theory, you\'ll develop a method you can adapt to any market condition.',
    'academy.feature2.title': 'Daily Trading Signals',
    'academy.feature2.description': 'Access the daily trade ideas and market insights shared by our analysts inside the community. We detect unusual volume and institutional movement within the options chain so you can trade with clarity and data-backed conviction. Each signal includes entry and exit points, stop-loss levels, and a full explanation of the reasoning behind the trade — so you don\'t just follow alerts; you understand the logic behind every decision.',
    'academy.feature3.title': 'Unusual Volume Analysis',
    'academy.feature3.description': 'Learn to identify where the smart money is moving. We teach you how to use filters, parameters, and analytical frameworks to detect high-potential trades before the rest of the market sees them. You\'ll understand how to adjust your strategies across different scenarios — earnings releases, consolidation phases, or high-momentum sessions. With this skill, you won\'t react to opportunities; you\'ll anticipate them.',
    'academy.feature4.title': 'Macro Insights & Exclusive Community',
    'academy.feature4.description': 'Join a private community focused on institutional analysis and macroeconomic understanding. We know major market movements originate from macro forces — that\'s why we provide weekly reports, live webinars, and a premium macro newsletter to keep you informed and prepared. At True Edge Academy, you don\'t just learn how to trade — you learn how to think like a professional trader.',
    'academy.cta': 'Join the Academy',
    
    // Insights
    'insights.title': 'True Edge Insights',
    'insights.subtitle': 'Expert knowledge to elevate your trading',
    'insights.article1.title': 'What Are Options? Understanding Call and Put Contracts',
    'insights.article1.description': 'A complete introduction to options, explaining how Call and Put contracts work and how traders use them to speculate or hedge in financial markets.',
    'insights.article2.title': 'The Greeks: Mastering Risk and Sensitivity in Options Trading',
    'insights.article2.description': 'Discover how Delta, Gamma, Theta, Vega, and Rho define your option\'s behavior — and how professionals use them to control risk and timing.',
    'insights.article3.title': 'Building an Edge: Core Options Strategies Every Trader Should Know',
    'insights.article3.description': 'Explore the most effective options strategies — from covered calls to iron condors — and learn when to apply each for maximum advantage.',
    'insights.article4.title': 'Decoding Unusual Options Flow: Inside True Edge Academy\'s Analytical Approach',
    'insights.article4.description': 'Understand how to identify real institutional activity in the options market and filter out noise to uncover high-confidence trading signals.',
    'insights.article5.title': 'Weekly Options Expiration: Maximizing Returns',
    'insights.article5.description': 'How to leverage weekly options for strategic entries and exits. Time decay works in your favor when you know the patterns.',
    'insights.article6.title': 'Risk Management in Options Trading',
    'insights.article6.description': 'Essential principles of position sizing, stop losses, and portfolio protection. The foundation of consistent profitability.',
    'insights.readMore': 'Read More',
    
    // Our Work
    'ourwork.title': 'Our Work',
    'ourwork.subtitle': 'Real results from our trading community',
    'ourwork.tradeBreakdown': 'Trade Breakdown',
    'ourwork.trade1.title': 'INBX | Anticipating the FDA Catalyst Before the Market',
    'ourwork.trade1.subtitle': 'FDA Catalyst Ignites 900% Premium Surge',
    'ourwork.trade1.flow': 'Strategy executed: $40 Call expiring November 21, 2026. Flow Identified: On November 10, our analysts detected a $323K call order in Inhibrx Biosciences (INBX) at the $40 strike while the stock traded near $27 — a day before the FDA resolution on the company\'s key therapy was set to be decided.',
    'ourwork.trade1.outcome': 'Outcome: The following day, INBX soared over +100%, closing at $57.29 after positive FDA trial results for Ozekibart. The 40C option premium rallied +78.6%, while other more out-of-the-money strikes with shorter expirations saw returns exceeding +500% as the breakthrough therapy showed significant benefits in treating chondrosarcoma, opening a multibillion-dollar market opportunity in rare oncology treatments.',
    'ourwork.trade1.lesson': 'Key Lesson: Following large call orders ahead of FDA catalysts can position you for explosive moves in biotech.',
    'ourwork.trade2.title': 'CRML | Anticipating the Rare Earth Mining Approval',
    'ourwork.trade2.subtitle': 'Unusual Institutional Positioning Before a Massive Rally',
    'ourwork.trade2.flow': 'Strategy executed: $10 Strike expiring February 20, 2026. Flow Identified: On October 2, our analysts identified a $233K institutional investment in Critical Metals (CRML) — a long-term call position 30% out of the money, set to expire in February 2026. This unusually aggressive bet signaled early conviction on future upside momentum.',
    'ourwork.trade2.outcome': 'Outcome: On October 13th the Trump administration announced a major investment in critical metals, validating the unusual flow. The stock closed at $29. We closed our position on October 14th at a closing premium of $8.00, delivering an extraordinary +344.4% return on our call premiums.',
    'ourwork.trade2.lesson': 'Key Lesson: Following large, long-dated institutional flows can position you ahead of major market-moving catalysts.',
    'ourwork.videoButton': 'Watch a True Edge Classic Analysis Video',
    
    // Portfolio Performance
    'portfolio.title': 'Portfolio Growth — October 2025 Trades',
    'portfolio.subtitle': 'The portfolio started at $10,000 and has appreciated to $17,080, reflecting a 242.5% ROI based on the premium paid. This demonstrates how defined-risk option strategies can yield exponential gains — only risk = the $2,920 premium (the rest is pure upside).',
    'portfolio.chartTitle': 'Defined-Risk Portfolio Growth: $10,000 → $17,080 (+242.5% ROI)',
    'portfolio.riskNote': 'The downside risk was strictly limited to the initial premium of $2,920 — while upside potential remained unlimited.',
    
    // Services
    'services.title': 'Services',
    'services.subtitle': 'Everything you need to master options trading',
    'services.skool.title': 'Skool Community',
    'services.skool.description': 'Access our premium community with structured courses, educational resources, and networking with committed traders.',
    'services.discord.title': 'Discord & Telegram Channel',
    'services.discord.description': 'Receive real-time signals, unusual volume alerts, and daily analysis directly on your device.',
    'services.mentorship.title': 'Mentorships 1:1',
    'services.mentorship.description': 'Personalized sessions to accelerate your progress and solve your specific trading questions.',
    'services.app.title': 'The True Edge App',
    'services.app.subtitle': 'Institutional Analysis for Everyone',
    'services.app.description': "We're building an advanced platform that will analyze options flow, open interest, and relevant derivatives market activity in real-time. Through AI models, the app will transform this data into clear reports, professional interpretations, and ready-to-use market theses. A new institutional analysis experience, now accessible to everyone.",
    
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
