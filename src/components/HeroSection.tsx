import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, ShieldAlert, Heart, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-homecare.webp";
import heroMobileImg from "@/assets/hero-mobile.webp";
import { Link } from "react-router-dom";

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
            alt="Avon Angels Home Care"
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

      {/* Static ambient glow */}
      <div
        className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full pointer-events-none opacity-20"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.35), transparent 65%)" }}
      />
      <div
        className="absolute -bottom-1/4 -right-1/4 w-3/4 h-3/4 rounded-full pointer-events-none opacity-15"
        style={{ background: "radial-gradient(circle, hsl(160 84% 50% / 0.25), transparent 60%)" }}
      />

      {/* Content */}
      <motion.div className="relative z-20 container pt-28 pb-16 sm:py-32 lg:py-24" style={{ y: textY, opacity }}>
        <div className="max-w-3xl">
          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold backdrop-blur-md mb-5 shadow-xs"
          >
            <Heart className="w-3.5 h-3.5 text-emerald-400" />
            <span>Avon Angels Home Care • Person-Centred Domiciliary Support</span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="text-[32px] xs:text-4xl sm:text-5xl lg:text-6xl font-display font-bold text-primary-foreground leading-[1.12] tracking-tight mb-5"
          >
            Compassionate Care.{" "}
            <span className="text-accent block sm:inline">Supporting Independent Living.</span>
          </motion.h1>

          {/* Subheading & Intro Paragraphs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.3 }}
            className="space-y-3 text-sm sm:text-base lg:text-lg font-body text-primary-foreground/85 mb-7 max-w-2xl leading-relaxed"
          >
            <p className="font-medium text-primary-foreground/95">
              Providing compassionate, personalised home care support for adults living with dementia and mental health needs.
            </p>
            <p>
              At Avon Angels Home Care, we believe everyone deserves to live with dignity, respect and independence. Our proposed domiciliary care services are designed to support adults in the comfort and familiarity of their own homes.
            </p>
            <p>
              We aim to provide individualised support that recognises each person's needs, preferences and personal circumstances.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.45 }}
            className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-7"
          >
            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} className="relative group w-full sm:w-auto">
              <div className="absolute -inset-1 rounded-full bg-accent/40 blur-lg opacity-40 group-hover:opacity-100 transition-opacity duration-500" />
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto relative bg-accent text-accent-foreground hover:bg-accent/90 font-body text-sm sm:text-base px-7 sm:px-8 py-5 sm:py-6 rounded-full shadow-xl font-semibold transition-all duration-300"
              >
                <Link to="/services">
                  <Sparkles className="w-4 h-4 mr-2" />
                  Discover Our Services <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Button
                size="lg"
                asChild
                className="w-full sm:w-auto bg-primary-foreground/10 border border-primary-foreground/35 text-primary-foreground hover:bg-primary-foreground/20 font-body text-sm sm:text-base px-7 sm:px-8 py-5 sm:py-6 rounded-full backdrop-blur-md transition-all duration-300 font-semibold"
              >
                <Link to="/contact">
                  <Phone className="w-4 h-4 mr-2" /> Contact Us
                </Link>
              </Button>
            </motion.div>
          </motion.div>

          {/* CQC Registration Statement */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="p-3.5 sm:p-4 rounded-2xl glass-dark border border-amber-400/30 max-w-2xl flex items-start gap-3 shadow-lg backdrop-blur-md"
          >
            <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-body text-primary-foreground/90 leading-relaxed">
              Avon Angels Home Care is currently applying for registration with the Care Quality Commission (CQC). We are not yet CQC registered.
            </p>
          </motion.div>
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
          className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 rounded-full bg-accent/70"
          />
        </motion.div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
