import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import TrueEdgeCountdownWaitlist from "@/components/ui/true-edge-countdown-waitlist";

// Configurable target for early access opening (UTC ISO).
// Change this single constant whenever the launch date moves.
const EARLY_ACCESS_TARGET = "2026-09-01T17:00:00Z";

const Waitlist = () => {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />

      <main className="flex-1 flex items-center justify-center px-6 py-28 md:py-36">
        <div className="w-full">
          <div className="max-w-3xl mx-auto mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase font-sans text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Volver
            </Link>
          </div>

          <TrueEdgeCountdownWaitlist
            targetDate={EARLY_ACCESS_TARGET}
            source="true_edge_app"
          />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Waitlist;
