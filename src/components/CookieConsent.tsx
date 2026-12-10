import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

const COOKIE_CONSENT_KEY = "avon_angels_cookie_consent";

export const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        const timer = setTimeout(() => setVisible(true), 800);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const handleChoice = (choice: "essential" | "all") => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {
      // Ignore
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Consent"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-2xl bg-card/95 backdrop-blur-xl border border-border/80 rounded-2xl shadow-2xl p-4 sm:p-5"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-body text-muted-foreground leading-relaxed">
            We use essential browser storage to ensure our website works smoothly and remember your preferences. Read our{" "}
            <Link to="/privacy-policy" className="text-primary font-semibold underline hover:text-primary/80">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-center flex-shrink-0">
          <button
            onClick={() => handleChoice("essential")}
            className="px-3.5 py-2 rounded-xl border border-border bg-background hover:bg-muted text-xs font-body font-semibold text-foreground transition-colors"
          >
            Essential Only
          </button>
          <button
            onClick={() => handleChoice("all")}
            className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-xs font-body font-semibold text-primary-foreground shadow-sm transition-colors"
          >
            Accept
          </button>
        </div>
      </div>
    </aside>
  );
};

export default CookieConsent;
