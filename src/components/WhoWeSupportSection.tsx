import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Users, HeartHandshake, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const ageGroups = [
  {
    icon: Users,
    title: "Adults aged 18–65",
    desc: "We aim to support younger and working-age adults who may experience mental health challenges, dementia or other needs affecting their everyday independence.",
    link: "/who-we-support#adults-18-65",
  },
  {
    icon: HeartHandshake,
    title: "Adults aged 65 and above",
    desc: "We aim to support older adults, including those living with dementia or experiencing age-related difficulties, helping them maintain their dignity, comfort and independence.",
    link: "/who-we-support#adults-65-plus",
  },
];

const WhoWeSupportSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="who-we-support" className="py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0 section-dark" />

      <div
        className="absolute top-1/2 left-1/4 w-72 h-72 rounded-full pointer-events-none opacity-45"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.16), transparent 70%)" }}
      />
      <div
        className="absolute top-1/2 right-1/4 w-60 h-60 rounded-full pointer-events-none opacity-35"
        style={{ background: "radial-gradient(circle, hsl(160 84% 50% / 0.12), transparent 70%)" }}
      />

      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-emerald-300 text-xs sm:text-sm font-body font-semibold mb-4">
            Who We Support
          </span>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-4">
            Supporting Adults of Different <span className="text-accent">Ages and Needs</span>
          </h2>
          <p className="font-body text-primary-foreground/80 text-base sm:text-lg">
            We intend to support adults across two age groups.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto">
          {ageGroups.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 35 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              className="group relative p-7 sm:p-9 rounded-3xl bg-card/15 backdrop-blur-lg border border-primary-foreground/15 hover:border-emerald-400/50 hover:bg-card/25 transition-all duration-300 shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 rounded-2xl bg-primary/25 border border-primary/35 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                  <group.icon className="w-7 h-7 text-emerald-300 group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-bold text-primary-foreground mb-3">
                  {group.title}
                </h3>
                <p className="font-body text-primary-foreground/80 text-sm sm:text-base leading-relaxed mb-6">
                  {group.desc}
                </p>
              </div>

              <Link
                to={group.link}
                className="inline-flex items-center gap-2 text-sm font-body font-semibold text-accent hover:underline"
              >
                Learn more <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeSupportSection;
