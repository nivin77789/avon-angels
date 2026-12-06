import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { CheckCircle2, HeartHandshake } from "lucide-react";

const commitments = [
  "Compassionate and respectful support.",
  "A person-centred approach.",
  "Respect for individual choices and preferences.",
  "Promoting dignity and independence.",
  "Understanding dementia and mental health needs.",
  "A commitment to safety and wellbeing.",
];

const WhyChooseSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="why-choose-us" className="py-16 sm:py-24 bg-background relative overflow-hidden">
      <div
        className="absolute top-1/2 right-0 w-80 h-80 rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.1), transparent 70%)" }}
      />

      <div className="container relative z-10" ref={ref}>
        <div className="max-w-5xl mx-auto rounded-3xl bg-card border border-border/70 p-7 sm:p-12 shadow-lg">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-body font-semibold mb-4">
                <HeartHandshake className="w-4 h-4" /> Why Choose Avon Angels Home Care?
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-4 leading-tight">
                Our Commitment <span className="text-gradient">to You</span>
              </h2>
              <p className="font-body text-muted-foreground text-sm sm:text-base leading-relaxed">
                Every aspect of our proposed service is designed around trust, respect, and understanding individual needs.
              </p>
            </motion.div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5 sm:gap-4">
              {commitments.map((item, idx) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.08 * idx, duration: 0.45 }}
                  className="p-4 rounded-2xl bg-background border border-border/70 hover:border-primary/40 hover:shadow-md transition-all duration-300 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm font-body font-medium text-foreground leading-snug">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
