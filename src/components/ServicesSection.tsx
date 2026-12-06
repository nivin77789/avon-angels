import { motion, useInView, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Brain, Sparkles, HandHeart, Users, Home, ArrowRight } from "lucide-react";

const services = [
  {
    id: "dementia-care",
    icon: Brain,
    title: "Dementia Care",
    tag: "Proposed Service",
    desc: "We aim to support adults living with dementia through compassionate and understanding care. Our approach will focus on maintaining familiar routines, promoting independence and providing reassurance in a comfortable home environment.",
    gradient: "from-emerald-400/20 to-teal-500/10",
  },
  {
    id: "mental-health-support",
    icon: Sparkles,
    title: "Mental Health Support",
    tag: "Proposed Service",
    desc: "We aim to support adults experiencing mental health challenges by promoting emotional wellbeing, confidence and independence. We recognise the importance of listening, understanding and providing respectful support.",
    gradient: "from-teal-400/20 to-cyan-500/10",
  },
  {
    id: "personal-care",
    icon: HandHeart,
    title: "Personal Care",
    tag: "Proposed Service",
    desc: "Our proposed personal care service will include assistance with everyday personal needs, while respecting each person's dignity, privacy and preferences.",
    gradient: "from-cyan-400/20 to-emerald-500/10",
  },
  {
    id: "companionship-support",
    icon: Users,
    title: "Companionship Support",
    tag: "Proposed Service",
    desc: "We recognise the importance of social interaction and meaningful relationships. Our proposed companionship support will encourage conversation, engagement and participation in everyday activities.",
    gradient: "from-emerald-400/20 to-green-500/10",
  },
  {
    id: "daily-living-support",
    icon: Home,
    title: "Daily Living Support",
    tag: "Proposed Service",
    desc: "We aim to assist adults with everyday routines, including meal preparation and maintaining a comfortable living environment, according to their assessed needs.",
    gradient: "from-green-400/20 to-teal-500/10",
  },
];

const Card3D = ({ service, index, isInView }: { service: typeof services[0]; index: number; isInView: boolean }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isTouchDevice = typeof window !== "undefined" && "ontouchstart" in window;
  const rafRef = useRef<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });

  const glareOpacity = useSpring(useTransform(mouseX, [-0.5, 0, 0.5], [0, 0.05, 0.15]), { stiffness: 150, damping: 25 });
  const glareX = useTransform(mouseX, [-0.5, 0.5], [20, 80]);
  const glareY = useTransform(mouseY, [-0.5, 0.5], [20, 80]);

  const handleMouse = (e: React.MouseEvent) => {
    if (isTouchDevice || !cardRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      if (cardRef.current) {
        const rect = cardRef.current.getBoundingClientRect();
        mouseX.set((clientX - rect.left) / rect.width - 0.5);
        mouseY.set((clientY - rect.top) / rect.height - 0.5);
      }
      rafRef.current = null;
    });
  };

  const handleLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  };

  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.08 * index, type: "spring", stiffness: 75 }}
      style={{ perspective: "1200px" }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouse}
        onMouseEnter={() => !isTouchDevice && setIsHovered(true)}
        onMouseLeave={handleLeave}
        style={{
          rotateX: isTouchDevice ? 0 : rotateX,
          rotateY: isTouchDevice ? 0 : rotateY,
          transformStyle: isTouchDevice ? "flat" : "preserve-3d",
        }}
        className="relative group cursor-default will-change-transform h-full"
      >
        <div
          className="relative h-full rounded-2xl p-6 sm:p-7 overflow-hidden border border-border/60 group-hover:border-primary/40 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-primary/10 flex flex-col justify-between"
          style={{
            background: "hsl(var(--card))",
            transform: "translateZ(0)",
          }}
        >
          <motion.div
            className={`absolute inset-0 bg-gradient-to-br ${service.gradient}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl"
            style={{
              opacity: glareOpacity,
              background: `radial-gradient(circle at ${glareX}% ${glareY}%, hsl(160 84% 70% / 0.35), transparent 55%)`,
            }}
          />

          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/30 transition-all duration-300">
                  <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors duration-300" />
                </div>
                <span className="text-[11px] font-semibold text-primary/80 bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 tracking-wide">
                  {service.tag}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-display font-bold text-foreground mb-2.5 group-hover:text-primary transition-colors duration-300">
                {service.title}
              </h3>

              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-5">
                {service.desc}
              </p>
            </div>

            <div className="pt-3 border-t border-border/50">
              <Link
                to={`/services#${service.id}`}
                className="inline-flex items-center gap-1.5 text-primary text-sm font-body font-semibold group-hover:translate-x-1 transition-all duration-300"
              >
                <span>Discover More</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32 section-green-light relative overflow-hidden">
      <div
        className="absolute top-20 left-10 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "hsl(160 84% 39% / 0.06)" }}
      />
      <div
        className="absolute bottom-10 right-10 w-80 h-80 rounded-full blur-[100px] pointer-events-none"
        style={{ background: "hsl(160 70% 50% / 0.05)" }}
      />

      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-body font-semibold mb-5">
            <motion.span
              className="w-2 h-2 rounded-full bg-primary"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            Our Services
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl font-display font-bold text-foreground mb-4 sm:mb-5">
            How We Can <span className="text-gradient">Support You</span>
          </h2>
          <p className="font-body text-muted-foreground text-base sm:text-lg leading-relaxed">
            Our proposed domiciliary care services will focus on providing personalised support to adults aged 18 and above.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Card3D key={s.id} service={s} index={i} isInView={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
