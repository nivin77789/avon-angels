import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Sparkles, Snowflake } from "lucide-react";
import heroImg from "@/assets/hero-homecare.webp";
import heroMobileImg from "@/assets/hero-mobile.webp";
import { Link } from "react-router-dom";
import { SantaClausVector, SantaBadgeVector, NewYearSparkleVector } from "./SantaClausVector";

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background with parallax & responsive mobile/tablet art direction */}
      <motion.div className="absolute inset-0" style={{ scale: imgScale }}>
        <picture className="w-full h-full block">
          <source media="(max-width: 1023px)" srcSet={heroMobileImg} type="image/webp" />
          <source media="(min-width: 1024px)" srcSet={heroImg} type="image/webp" />
          <img
            src={heroImg}
            alt="Carer sharing a warm conversation with an older adult at home"
            width={1920}
            height={1071}
            className="w-full h-full object-cover object-top sm:object-center"
            loading="eager"
            // @ts-expect-error fetchpriority is supported in modern browsers
            fetchpriority="high"
            decoding="async"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/90 via-foreground/80 to-foreground/55 lg:bg-gradient-to-r lg:from-foreground/95 lg:via-foreground/80 lg:to-foreground/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent" />
      </motion.div>

      {/* Festive ambient Christmas glow: warm gold, crimson, and evergreen */}
      <div
        className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full pointer-events-none opacity-25"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.4), transparent 65%)" }}
      />
      <div
        className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(220, 38, 38, 0.28), transparent 60%)" }}
      />
      <div
        className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, rgba(251, 191, 36, 0.25), transparent 65%)" }}
      />

      {/* Content */}
      <motion.div className="relative z-20 container pt-28 pb-16 sm:py-32 lg:py-24" style={{ y: textY, opacity }}>
        <div className="max-w-3xl">
          {/* Festive Christmas & New Year Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-red-600/25 via-emerald-500/20 to-amber-500/25 border border-amber-300/40 text-amber-200 text-xs font-semibold backdrop-blur-md mb-5 shadow-md"
          >
            <Snowflake className="w-3.5 h-3.5 text-amber-300" />
            <span>Merry Christmas &amp; Happy New Year 2027 • Avon Angels Home Care</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-[32px] xs:text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-[1.12] tracking-tight mb-5"
          >
            Compassionate Care.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-amber-200 to-emerald-400 block sm:inline">
              Supporting Independent Living.
            </span>
          </motion.h1>

          {/* Subheading & Intro Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="space-y-3 text-sm sm:text-base lg:text-lg font-body text-primary-foreground/85 mb-7 max-w-2xl leading-relaxed"
          >
            <p className="font-medium text-primary-foreground/95">
              Providing compassionate, personalised home support for adults living with dementia and mental health needs.
            </p>
            <p>
              At Avon Angels Home Care, we believe everyone deserves to live with dignity, respect and independence. Our home support services are designed to help adults thrive in the comfort and familiarity of their own homes.
            </p>
            <p>
              We provide individualised support that recognises each person's needs, preferences and personal circumstances.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4"
          >
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} className="relative group w-full sm:w-auto">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-red-500/45 via-amber-400/40 to-emerald-500/45 blur-lg opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto relative bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 border border-amber-300/35 text-white font-body text-sm sm:text-base px-7 sm:px-8 py-5 sm:py-6 rounded-full shadow-xl font-semibold transition-all duration-300"
              >
                <Link to="/services">
                  <Sparkles className="w-4 h-4 mr-2 text-amber-200" />
                  Discover Our Services <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto bg-red-600/25 border border-amber-300/40 text-primary-foreground hover:bg-red-600/40 font-body text-sm sm:text-base px-7 sm:px-8 py-5 sm:py-6 rounded-full backdrop-blur-md transition-all duration-300 font-semibold"
              >
                <Link to="/contact">
                  <Phone className="w-4 h-4 mr-2 text-amber-200" /> Contact Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* Mobile/Tablet Santa Claus & New Year 2027 Greeting Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="lg:hidden mt-7 p-4 rounded-2xl glass-dark border border-amber-300/35 flex items-center gap-3.5 shadow-xl backdrop-blur-md"
          >
            <SantaBadgeVector className="w-12 h-12 flex-shrink-0 drop-shadow-md" />
            <div className="flex-1">
              <div className="text-xs font-display font-bold text-amber-200 flex items-center gap-1.5">
                <Snowflake className="w-3.5 h-3.5 text-amber-300" />
                <span>Merry Christmas &amp; Happy New Year 2027</span>
                <NewYearSparkleVector className="w-4 h-4" />
              </div>
              <p className="text-xs font-body text-primary-foreground/80 leading-relaxed mt-0.5">
                Wishing adults and families across Stratford-upon-Avon and Warwickshire warmth, comfort and a joyful New Year ahead.
              </p>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Festive Desktop Santa Claus Vector + Christmas & New Year 2027 Card */}
      <motion.div
        initial={{ opacity: 0, x: 80 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.85, type: "spring" }}
        className="hidden lg:flex flex-col items-center absolute right-10 bottom-16 z-20"
      >
        <div className="relative flex items-end justify-center">
          <SantaClausVector className="w-44 h-52 -mb-6 relative z-10 drop-shadow-2xl" />
          <motion.div
            animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-2 -right-3 z-20 flex flex-col items-center bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 font-display font-extrabold text-xs px-2.5 py-1.5 rounded-2xl shadow-xl border border-amber-200"
          >
            <NewYearSparkleVector className="w-6 h-6" />
            <span>2027</span>
          </motion.div>
        </div>
        <div className="glass-dark rounded-3xl p-5 pt-7 w-76 max-w-[19rem] border border-amber-300/35 shadow-2xl backdrop-blur-xl relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-500 via-amber-300 to-emerald-400" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-body font-semibold text-amber-200 uppercase tracking-wider flex items-center gap-1.5">
              <Snowflake className="w-3.5 h-3.5 text-amber-300" /> Christmas &amp; New Year 2027
            </span>
          </div>
          <p className="text-sm font-display font-bold text-primary-foreground leading-snug mb-1.5">
            Warmth, Dignity &amp; Companionship Into the New Year
          </p>
          <p className="text-xs font-body text-primary-foreground/75 leading-relaxed">
            Wishing adults and families across Stratford-upon-Avon and Warwickshire a peaceful Christmas and joyful 2027.
          </p>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        onClick={() => scrollTo("about")}
        aria-label="Scroll to welcome section"
        className="hidden sm:block absolute bottom-8 left-1/2 -translate-x-1/2 z-20 group"
      >
        <div className="absolute -inset-4 rounded-full bg-primary-foreground/5 group-hover:bg-primary-foreground/10 transition-colors" />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-amber-300/40 flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 rounded-full bg-amber-300/80"
          />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
