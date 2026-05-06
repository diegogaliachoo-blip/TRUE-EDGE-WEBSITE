import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from "lucide-react";

type Service = {
  id: string;
  tag: string;
  title: string;
  description: string;
  bullets: string[];
  cta: string;
  ctaTarget: string; // DOM id to smooth-scroll to (or full URL when ready)
  featured?: boolean;
};

const services: Service[] = [
  {
    id: "skool",
    tag: "Acceso limitado",
    title: "Comunidad Skool",
    description:
      "Entra en el entorno privado de True Edge, donde centralizamos formación, análisis y operativas documentadas para que puedas aprender y acompañar el proceso en tiempo real.",
    bullets: [
      "Videos educativos sobre opciones, futuros, análisis de mercado y gestión del riesgo.",
      "Webinars y nuevos cursos añadidos de forma progresiva.",
      "Discord exclusivo con nuestras entradas, análisis y operativas en directo.",
      "Sesiones de análisis sobre volúmenes inusuales, estructura de mercado y oportunidades activas.",
      "Acceso a contenido organizado para avanzar paso a paso dentro de la comunidad.",
    ],
    cta: "Unirme a la comunidad",
    ctaTarget: "https://calendly.com/truedgeacademy/30min",
  },
  {
    id: "mentorship",
    tag: "Servicio más cotizado",
    title: "Clases 1 a 1",
    description:
      "Nuestro acompañamiento más personalizado. Diseñado para quienes quieren acelerar su curva de aprendizaje con una estructura directa, seguimiento individual y aplicación práctica en mercado.",
    bullets: [
      "4 clases privadas de 1 hora cada una.",
      "Formación de 0 a 100 en mercados financieros, opciones y futuros.",
      "Todo lo incluido en Comunidad Skool: videos, webinars y Discord exclusivo.",
      "Seguimiento personalizado de tu cartera y evolución.",
      "Acceso al grupo privado de WhatsApp donde compartimos ideas, comentarios y entradas adicionales.",
      "Enfoque adaptado a tu nivel, objetivos y disponibilidad.",
    ],
    cta: "Solicitar plaza 1 a 1",
    ctaTarget: "https://calendly.com/truedgeacademy/30min",
    featured: true,
  },
  {
    id: "app",
    tag: "Muy pronto disponible",
    title: "True Edge App",
    description:
      "Estamos construyendo una aplicación con análisis, entradas, newsletter y alertas. Además, como parte del servicio, cada cliente accede a un dashboard propietario de True Edge —fuera de la app— para hacer seguimiento del rendimiento de su cartera de opciones y de sus cuentas de futuros.",
    bullets: [
      "Actualizaciones diarias dentro de la app con análisis, entradas y visión de mercado.",
      "Newsletter integrado en la aplicación.",
      "Alertas sobre volúmenes inusuales y oportunidades relevantes.",
      "Acceso, fuera de la app, a un dashboard propietario de True Edge para cada cliente.",
      "Cartera de opciones conectada directamente a IBKR para track record en tiempo real.",
      "Análisis de cuentas de futuros, tanto de capital propio como de prop firms, con journaling y métricas.",
      "Herramientas diseñadas para medir consistencia, riesgo y evolución operativa.",
    ],
    cta: "Entrar en lista de espera",
    ctaTarget: "https://calendly.com/truedgeacademy/30min",
  },
];

const scrollToTarget = (target: string) => {
  if (target.startsWith("http")) {
    window.open(target, "_blank", "noopener,noreferrer");
    return;
  }
  if (target.startsWith("/")) {
    window.location.href = target;
    return;
  }
  document
    .getElementById(target)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
};

const Services = () => {
  return (
    <section id="services" className="bg-background py-20 md:py-28">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="section-label">Nuestros Servicios</span>
          <h2
            className="font-display font-semibold text-foreground mt-3 mb-3"
            style={{
              fontSize: "clamp(1.7rem, 3vw, 2.4rem)",
              letterSpacing: "0.01em",
            }}
          >
            Acceso a la infraestructura de True Edge
          </h2>
          <div className="gold-rule" />
          <p
            className="font-sans font-light text-muted-foreground mx-auto mt-5"
            style={{
              maxWidth: "640px",
              fontSize: "0.9rem",
              lineHeight: 1.8,
            }}
          >
            Formación, comunidad y herramientas diseñadas para ayudarte a pasar de
            aprender conceptos aislados a operar con estructura, análisis y
            seguimiento real.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 items-stretch">
          {services.map((service) => (
            <article
              key={service.id}
              className={[
                "relative flex flex-col h-full bg-card rounded-sm overflow-hidden transition-colors duration-300",
                service.featured
                  ? "border border-primary/60 shadow-[0_0_40px_-12px_hsl(var(--primary)/0.35)] lg:-translate-y-2"
                  : "border border-border/50 hover:border-primary/30",
              ].join(" ")}
            >
              {service.featured && (
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)",
                  }}
                />
              )}

              {/* Header — tag + title */}
              <div className="px-7 md:px-8 pt-8 md:pt-10 pb-2">
                <span
                  className="inline-block text-[10px] tracking-[0.22em] uppercase font-sans px-3 py-1 rounded-sm mb-5"
                  style={{
                    color: "hsl(var(--primary))",
                    background: "hsl(var(--background) / 0.6)",
                    border: "1px solid hsl(var(--primary) / 0.35)",
                  }}
                >
                  {service.tag}
                </span>

                <h3
                  className="font-display font-semibold text-foreground"
                  style={{
                    fontSize: "clamp(1.7rem, 2.4vw, 2.1rem)",
                    letterSpacing: "0.005em",
                    lineHeight: 1.15,
                  }}
                >
                  {service.title}
                </h3>

                <span
                  aria-hidden
                  className="block mt-5"
                  style={{
                    width: "48px",
                    height: "1px",
                    background:
                      "linear-gradient(90deg, hsl(var(--primary) / 0.6), transparent)",
                  }}
                />
              </div>

              {/* Body */}
              <div className="flex flex-col flex-1 px-7 md:px-8 pt-5 pb-8 md:pb-10">
                <p
                  className="font-sans font-light text-muted-foreground mb-6"
                  style={{ fontSize: "0.85rem", lineHeight: 1.75 }}
                >
                  {service.description}
                </p>

                <ul className="space-y-3 mb-8 flex-1">
                  {service.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex gap-3 text-muted-foreground"
                      style={{ fontSize: "0.8rem", lineHeight: 1.7 }}
                    >
                      <Check
                        className="shrink-0 mt-[3px] w-3.5 h-3.5"
                        style={{ color: "hsl(var(--primary))" }}
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant="cool"
                  onClick={() => scrollToTarget(service.ctaTarget)}
                  className="w-full justify-center px-6 py-3 text-[10px] tracking-[0.22em] uppercase font-sans font-medium"
                >
                  {service.cta}
                  <ArrowRight className="ml-2 w-3.5 h-3.5" />
                </Button>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;
