import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type WaitlistStatus = "idle" | "loading" | "ok" | "exists" | "error";

type Props = {
  /** Target ISO date string for early-access opening. */
  targetDate: string;
  source?: string;
};

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  finished: boolean;
};

const calcTimeLeft = (target: number): TimeLeft => {
  const diff = target - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, finished: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    finished: false,
  };
};

const isValidEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const pad = (n: number) => n.toString().padStart(2, "0");

const Digit = ({ value }: { value: string }) => (
  <span className="relative inline-block w-[1ch] h-[1em] overflow-hidden align-baseline">
    <AnimatePresence mode="wait" initial={false}>
      <motion.span
        key={value}
        initial={{ y: "100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        exit={{ y: "-100%", opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 flex items-center justify-center"
      >
        {value}
      </motion.span>
    </AnimatePresence>
  </span>
);

const Segment = ({ value, label }: { value: number; label: string }) => {
  const padded = pad(value);
  return (
    <div className="flex flex-col items-center">
      <div
        className="relative font-display font-semibold tabular-nums text-foreground flex items-baseline"
        style={{
          fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
          letterSpacing: "0.02em",
          lineHeight: 1,
        }}
      >
        <Digit value={padded[0]} />
        <Digit value={padded[1]} />
      </div>
      <span
        className="font-sans uppercase mt-3"
        style={{
          fontSize: "0.65rem",
          letterSpacing: "0.3em",
          color: "hsl(var(--primary) / 0.85)",
        }}
      >
        {label}
      </span>
    </div>
  );
};

const Separator = () => (
  <span
    aria-hidden
    className="font-display font-semibold tabular-nums select-none"
    style={{
      fontSize: "clamp(2rem, 5vw, 3.5rem)",
      lineHeight: 1,
      color: "hsl(var(--primary) / 0.4)",
    }}
  >
    :
  </span>
);

const TrueEdgeCountdownWaitlist = ({ targetDate, source = "true_edge_app" }: Props) => {
  const targetTs = useMemo(() => new Date(targetDate).getTime(), [targetDate]);
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calcTimeLeft(targetTs));
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<WaitlistStatus>("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(calcTimeLeft(targetTs)), 1000);
    return () => window.clearInterval(id);
  }, [targetTs]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    setErrorMsg(null);

    if (!isValidEmail(normalized)) {
      setStatus("error");
      setErrorMsg("Introduce un correo válido.");
      return;
    }

    setStatus("loading");
    try {
      const { data, error } = await supabase.functions.invoke<{
        status: "ok" | "already_exists" | "error";
        error?: string;
      }>("send-waitlist-signup", {
        body: { email: normalized, source },
      });

      if (error) throw error;

      if (data?.status === "ok") {
        setStatus("ok");
        setEmail("");
      } else if (data?.status === "already_exists") {
        setStatus("exists");
      } else {
        setStatus("error");
        setErrorMsg(data?.error ?? "No se pudo completar el registro.");
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo completar el registro.";
      setStatus("error");
      setErrorMsg(message);
    }
  };

  return (
    <article
      className="relative bg-card border border-primary/30 rounded-sm p-8 md:p-12 lg:p-14 max-w-3xl w-full mx-auto"
      style={{
        boxShadow: "0 0 80px -25px hsl(var(--primary) / 0.3)",
      }}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="text-center"
      >
        <span className="section-label">Early Access Opening Soon</span>
        <h1
          className="font-display font-semibold text-foreground mt-3 mb-3"
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            letterSpacing: "0.01em",
            lineHeight: 1.1,
          }}
        >
          True Edge App
        </h1>
        <div className="gold-rule" />
      </motion.div>

      {/* Countdown */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="mt-10 md:mt-12 flex items-end justify-center gap-3 md:gap-6"
      >
        {timeLeft.finished ? (
          <span
            className="font-display text-foreground"
            style={{ fontSize: "clamp(1.4rem, 2.6vw, 2rem)" }}
          >
            Disponible muy pronto.
          </span>
        ) : (
          <>
            <Segment value={timeLeft.days} label="Days" />
            <Separator />
            <Segment value={timeLeft.hours} label="Hours" />
            <Separator />
            <Segment value={timeLeft.minutes} label="Minutes" />
            <Separator />
            <Segment value={timeLeft.seconds} label="Seconds" />
          </>
        )}
      </motion.div>

      {/* Form */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        onSubmit={handleSubmit}
        className="mt-10 md:mt-12 mx-auto w-full max-w-xl"
      >
        <label htmlFor="waitlist-email" className="sr-only">
          Email
        </label>
        <div className="flex flex-col gap-4">
          <div className="relative">
            <Mail
              className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
              style={{ color: "hsl(var(--primary) / 0.7)" }}
            />
            <input
              id="waitlist-email"
              type="email"
              required
              autoComplete="email"
              placeholder="Introduce tu correo"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={status === "loading"}
              className="w-full bg-background/60 border border-border/70 focus:border-primary/70 focus:outline-none rounded-sm pl-11 pr-4 py-4 text-base text-foreground placeholder:text-muted-foreground/70 transition-colors duration-200"
            />
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-sm bg-gradient-to-t from-primary to-primary/85 text-primary-foreground border border-b-2 border-[hsl(36,35%,35%)] ring-1 ring-inset ring-white/15 shadow-md shadow-primary/20 hover:brightness-110 active:brightness-90 disabled:opacity-60 disabled:cursor-not-allowed text-[11px] tracking-[0.24em] uppercase font-sans font-medium transition-[filter] duration-200"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Enviando…
              </>
            ) : (
              <>
                Unirme a la lista de espera
                <ArrowRight className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>

        {/* Status messages */}
        <div className="mt-4 min-h-[1.25rem] text-center">
          {status === "ok" && (
            <p
              className="inline-flex items-center gap-2 font-sans text-sm"
              style={{ color: "hsl(var(--primary))" }}
            >
              <CheckCircle2 className="w-4 h-4" />
              Gracias. Te avisaremos cuando True Edge App esté disponible.
            </p>
          )}
          {status === "exists" && (
            <p className="font-sans text-sm text-muted-foreground">
              Este email ya está en la lista de espera.
            </p>
          )}
          {status === "error" && (
            <p className="font-sans text-sm text-destructive">
              {errorMsg ?? "Algo ha salido mal. Inténtalo de nuevo."}
            </p>
          )}
        </div>
      </motion.form>
    </article>
  );
};

export default TrueEdgeCountdownWaitlist;
