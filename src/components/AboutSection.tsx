import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import { Heart, ShieldCheck } from "lucide-react";
import aboutImg from "@/assets/about-team.webp";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  // 3D tilt for image
  const imgRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 20 });
  const rotY = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 20 });
  const glareX = useTransform(mx, [-0.5, 0.5], [20, 80]);
  const glareY = useTransform(my, [-0.5, 0.5], [20, 80]);
  const glareOp = useSpring(useTransform(mx, [-0.5, 0, 0.5], [0, 0.02, 0.15]), { stiffness: 150, damping: 25 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!imgRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      if (imgRef.current) {
        const rect = imgRef.current.getBoundingClientRect();
        mx.set((clientX - rect.left) / rect.width - 0.5);
        my.set((clientY - rect.top) / rect.height - 0.5);
      }
      rafRef.current = null;
    });
  };
  const handleLeave = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    mx.set(0);
    my.set(0);
  };

  return (
    <section id="about" className="py-16 sm:py-24 lg:py-32 bg-background relative overflow-hidden">
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.12), transparent 70%)" }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, hsl(160 84% 50% / 0.1), transparent 70%)" }}
      />

      <div className="container relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* 3D Image */}
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: -15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 1, type: "spring", stiffness: 60 }}
            className="relative"
            style={{ perspective: "1200px" }}
          >
            <motion.div
              ref={imgRef}
              onMouseMove={handleMouse}
              onMouseLeave={handleLeave}
              style={{ rotateX: rotX, rotateY: rotY, transformStyle: "preserve-3d" }}
              className="relative rounded-3xl overflow-hidden cursor-default"
            >
              <img
                src={aboutImg}
                alt="Supportive home care interaction representing dignity and companionship"
                width={1920}
                height={1059}
                className="w-full h-[280px] sm:h-[380px] lg:h-[480px] object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
              <motion.div
                className="pointer-events-none absolute inset-0 rounded-3xl"
                style={{
                  opacity: glareOp,
                  background: `radial-gradient(circle at ${glareX}% ${glareY}%, hsl(160 84% 70% / 0.4), transparent 55%)`,
                }}
              />
            </motion.div>

            {/* 3D Floating badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-4 right-2 sm:-bottom-6 sm:-right-6 bg-card rounded-2xl p-4 sm:p-5 border border-border shadow-xl backdrop-blur-md"
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm sm:text-base font-display font-bold text-foreground">
                    Person-Centred Care
                  </div>
                  <div className="text-xs font-body text-muted-foreground flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" /> Dignity, Independence & Wellbeing
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="absolute inset-0 sm:-inset-4 border-2 border-primary/10 rounded-[2rem] -z-10"
            />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, type: "spring", stiffness: 60 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-body font-semibold mb-5">
              <motion.span
                className="w-2 h-2 rounded-full bg-primary"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              Welcome to Avon Angels Home Care
            </span>

            <h2 className="text-3xl lg:text-5xl font-display font-bold text-foreground mb-6 leading-tight">
              Care That Makes a <span className="text-gradient">Difference</span>
            </h2>

            <div className="space-y-4 font-body text-muted-foreground text-base sm:text-lg leading-relaxed">
              <p>
                At Avon Angels Home Care, our vision is to provide compassionate and person-centred support that enables adults to maintain their independence and enjoy a better quality of life.
              </p>
              <p>
                We understand that receiving care at home is a personal decision. Whether someone is living with dementia, experiencing mental health challenges or requiring assistance with everyday activities, the right support can make a meaningful difference.
              </p>
              <p>
                Our proposed services will focus on understanding each person's individual circumstances, respecting their choices and promoting their dignity and wellbeing.
              </p>
              <p className="text-foreground/90 font-medium">
                We believe good support is not simply about meeting everyday needs. It is about building trust, encouraging independence and helping people feel valued.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
