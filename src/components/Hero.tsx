import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import CandlestickBackground from "./CandlestickBackground";
import WireframeGlobe from "./WireframeGlobe";

const ROTATING_WORDS = ["Opciones", "Futuros"] as const;

const Hero = () => {
  const [wordIdx, setWordIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setWordIdx((i) => (i + 1) % ROTATING_WORDS.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const scrollToServices = () => {
    const target =
      document.getElementById("servicios") ?? document.getElementById("services");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="inicio"
      className="relative overflow-hidden flex flex-col items-center justify-center"
      style={{ height: "calc(100vh / 0.78)" }}
    >
      <span id="home" className="absolute -top-px left-0" aria-hidden />

      <CandlestickBackground />

      <div
        className="absolute inset-0 z-[1]"
        style={{
          background:
            "linear-gradient(180deg, hsla(220,30%,5%,0.40) 0%, hsla(220,28%,7%,0.55) 50%, hsla(220,28%,8%,0.88) 100%)",
        }}
      />

      {/* Main content group */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center px-6 w-full"
        style={{ marginTop: "-6%" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* Globe — bigger */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: "1.25rem" }}
        >
          <WireframeGlobe size={430} />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="font-display font-semibold uppercase"
          style={{
            fontSize: "clamp(2.5rem, 4.8vw, 4rem)",
            letterSpacing: "0.25em",
            lineHeight: 1,
            marginBottom: "1rem",
            color: "rgba(255,255,255,0.97)",
          }}
        >
          True Edge
        </motion.h1>

        {/* Vertical word dial — Opciones / Futuros */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.0, delay: 0.55, ease: "easeOut" }}
          className="relative flex items-center justify-center"
          style={{
            marginBottom: "1rem",
            height: "1.6rem",
            width: "min(320px, 80vw)",
            overflow: "hidden",
          }}
          aria-live="polite"
        >
          {/* faint side rules to give the dial its institutional frame */}
          <span
            aria-hidden
            className="absolute left-0 top-1/2 -translate-y-1/2"
            style={{
              width: "60px",
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, hsl(var(--primary) / 0.35))",
            }}
          />
          <span
            aria-hidden
            className="absolute right-0 top-1/2 -translate-y-1/2"
            style={{
              width: "60px",
              height: "1px",
              background:
                "linear-gradient(90deg, hsl(var(--primary) / 0.35), transparent)",
            }}
          />

          <AnimatePresence mode="wait">
            <motion.span
              key={ROTATING_WORDS[wordIdx]}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-100%", opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display"
              style={{
                color: "hsl(var(--primary))",
                fontSize: "clamp(0.95rem, 1.35vw, 1.15rem)",
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                lineHeight: 1.6,
                textShadow: "0 0 18px hsl(var(--primary) / 0.18)",
              }}
            >
              {ROTATING_WORDS[wordIdx]}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Gold rule */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="gold-rule"
          style={{ marginBottom: "1.1rem" }}
        />

        {/* Subtitle — bright white */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="font-sans font-light"
          style={{
            fontSize: "clamp(0.72rem, 1vw, 0.82rem)",
            lineHeight: 1.9,
            letterSpacing: "0.06em",
            maxWidth: "520px",
            marginBottom: "1.75rem",
            color: "rgba(220, 225, 235, 0.88)",
          }}
        >
          Especialízate en opciones y futuros. Genera rentabilidad en cualquier condición de mercado.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65, ease: "easeOut" }}
          style={{ marginBottom: "2rem" }}
        >
          <Button
            variant="cool"
            onClick={scrollToServices}
            className="px-7 py-3 text-[10px] tracking-[0.2em] uppercase font-sans font-medium"
          >
            Únete ya <ArrowRight className="ml-2 w-3 h-3" />
          </Button>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

export default Hero;
