import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SantaBadgeVector, NewYearSparkleVector } from "./SantaClausVector";

interface CTASectionProps {
  festive?: boolean;
}

const CTASection = ({ festive = false }: CTASectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 sm:py-24 relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: festive
            ? "linear-gradient(135deg, hsl(158 68% 24%), hsl(160 84% 30%) 55%, hsl(352 62% 28%))"
            : "linear-gradient(135deg, hsl(160 84% 39%), hsl(160 70% 28%))",
        }}
      />

      <div
        className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none"
        style={{
          background: festive
            ? "radial-gradient(ellipse at 20% 50%, rgba(251, 191, 36, 0.28), transparent 50%)"
            : "radial-gradient(ellipse at 20% 50%, hsl(160 84% 50% / 0.3), transparent 50%)",
        }}
      />
      <div
        className="absolute top-0 left-0 w-full h-full opacity-25 pointer-events-none"
        style={{
          background: festive
            ? "radial-gradient(ellipse at 80% 50%, rgba(220, 38, 38, 0.25), transparent 50%)"
            : "radial-gradient(ellipse at 80% 50%, hsl(160 60% 60% / 0.4), transparent 50%)",
        }}
      />

      <div className="container relative z-10 px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-body font-semibold mb-6 backdrop-blur-sm ${
              festive
                ? "bg-white/15 border border-amber-300/40 text-amber-100"
                : "bg-white/15 text-primary-foreground"
            }`}
          >
            {festive ? (
              <>
                <SantaBadgeVector className="w-5 h-5" />
                <Snowflake className="w-3.5 h-3.5 text-amber-300" />
                <span>Merry Christmas &amp; Happy New Year 2027 • Avon Angels Home Care</span>
                <NewYearSparkleVector className="w-4 h-4" />
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Avon Angels Home Care</span>
              </>
            )}
          </motion.span>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-5 leading-tight">
            Your Wellbeing Matters to Us
          </h2>

          <p className="font-body text-primary-foreground/85 text-sm sm:text-lg mb-8 sm:mb-10 max-w-2xl mx-auto leading-relaxed">
            Choosing the right support is an important decision. At Avon Angels Home Care, our aim is to make that journey easier through understanding, compassion and a commitment to individual wellbeing.
          </p>

          <div className="flex justify-center">
            <Button
              asChild
              size="lg"
              className={`font-body text-sm sm:text-base px-8 py-6 rounded-full shadow-xl font-semibold ${
                festive
                  ? "bg-card text-foreground hover:bg-card/90 ring-2 ring-amber-300/50"
                  : "bg-card text-foreground hover:bg-card/90"
              }`}
            >
              <Link to="/contact">
                Get in Touch <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
