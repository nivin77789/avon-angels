import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Shield, Handshake, Compass, Scale, ShieldCheck } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Compassion",
    desc: "We believe everyone deserves kindness, patience and understanding.",
  },
  {
    icon: Shield,
    title: "Dignity",
    desc: "We respect every person's privacy, individuality and personal choices.",
  },
  {
    icon: Handshake,
    title: "Respect",
    desc: "We value the opinions, backgrounds and experiences of the adults we aim to support.",
  },
  {
    icon: Compass,
    title: "Independence",
    desc: "We encourage adults to maintain their abilities and make their own decisions.",
  },
  {
    icon: Scale,
    title: "Equality",
    desc: "We are committed to treating everyone fairly and without discrimination.",
  },
  {
    icon: ShieldCheck,
    title: "Safety",
    desc: "We recognise the importance of safeguarding and protecting the welfare of adults.",
  },
];

const ValuesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="values" className="py-16 sm:py-24 lg:py-28 section-green-light relative overflow-hidden">
      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-body font-semibold mb-4">
            Our Values
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-foreground mb-4">
            The Values That <span className="text-gradient">Guide Us</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.08 * i, duration: 0.5 }}
              className="p-6 sm:p-7 rounded-2xl bg-card border border-border/60 hover:border-primary/40 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <v.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {v.title}
              </h3>
              <p className="text-sm font-body text-muted-foreground leading-relaxed">
                {v.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
