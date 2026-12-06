import { motion } from "framer-motion";
import { ArrowUp, Phone, Mail, MapPin, MessageCircle, ShieldAlert } from "lucide-react";
import avonLogo from "@/assets/avon_angels.webp";
import { Link } from "react-router-dom";

const quickLinksCol1 = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Our Services", path: "/services" },
  { label: "Who We Support", path: "/who-we-support" },
];

const quickLinksCol2 = [
  { label: "Our Approach", path: "/our-approach" },
  { label: "Our Team", path: "/team" },
  { label: "FAQs", path: "/faq" },
  { label: "Contact Us", path: "/contact" },
];

const proposedServiceLinks = [
  { label: "Dementia Care", path: "/services#dementia-care" },
  { label: "Mental Health Support", path: "/services#mental-health-support" },
  { label: "Personal Care", path: "/services#personal-care" },
  { label: "Companionship Support", path: "/services#companionship-support" },
  { label: "Daily Living Support", path: "/services#daily-living-support" },
];

const Footer = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="section-dark pt-16 pb-8 relative overflow-hidden">
      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(160 84% 39%) 1px, transparent 1px), linear-gradient(90deg, hsl(160 84% 39%) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />
      {/* Glow orb */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(ellipse, hsl(160 84% 39% / 0.12), transparent 70%)" }}
      />

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          {/* Company bio */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Link to="/" className="inline-block">
                <img src={avonLogo} alt="Avon Angels Home Care" className="h-12 w-auto" />
              </Link>
            </div>
            <h4 className="font-display font-semibold text-primary-foreground text-base mb-2">
              Avon Angels Home Care
            </h4>
            <p className="text-sm font-body text-primary-foreground/75 leading-relaxed mb-2 max-w-sm">
              Compassionate and person-centred domiciliary care for adults.
            </p>
            <p className="text-sm font-body text-primary-foreground/55 leading-relaxed mb-5 max-w-sm">
              Our proposed areas of support include dementia care, mental health support, personal care, companionship and daily living support.
            </p>
            <div className="space-y-2">
              <a
                href="tel:+447500111987"
                className="flex items-center gap-2 text-sm font-body text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Phone className="w-4 h-4 text-accent" /> +44 7500 111987
              </a>
              <a
                href="https://wa.me/447500111987"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-body text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366]" /> WhatsApp: +44 7500 111987
              </a>
              <a
                href="mailto:hello@avonangels.co.uk"
                className="flex items-center gap-2 text-sm font-body text-primary-foreground/65 hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 text-accent" /> hello@avonangels.co.uk
              </a>
              <div className="flex items-center gap-2 text-sm font-body text-primary-foreground/65">
                <MapPin className="w-4 h-4 text-accent" /> Stratford-upon-Avon, Warwickshire, UK
              </div>
            </div>
          </motion.div>

          {/* Quick Links Column 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h4 className="font-display font-semibold text-primary-foreground mb-5 text-sm">Quick Links</h4>
            <div className="space-y-2.5">
              {quickLinksCol1.map((s) => (
                <Link
                  key={s.label}
                  to={s.path}
                  className="block text-sm font-body text-primary-foreground/60 hover:text-accent hover:translate-x-1 transition-all"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Quick Links Column 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h4 className="font-display font-semibold text-primary-foreground mb-5 text-sm">Information</h4>
            <div className="space-y-2.5">
              {quickLinksCol2.map((s) => (
                <Link
                  key={s.label}
                  to={s.path}
                  className="block text-sm font-body text-primary-foreground/60 hover:text-accent hover:translate-x-1 transition-all"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Proposed Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h4 className="font-display font-semibold text-primary-foreground mb-5 text-sm">Proposed Services</h4>
            <div className="space-y-2.5">
              {proposedServiceLinks.map((s) => (
                <Link
                  key={s.label}
                  to={s.path}
                  className="block text-sm font-body text-primary-foreground/60 hover:text-accent hover:translate-x-1 transition-all"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* CQC Registration Statement */}
        <div className="mb-8 p-4 sm:p-5 rounded-2xl bg-primary-foreground/5 border border-primary-foreground/15 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm font-body text-primary-foreground/80 leading-relaxed">
            <strong className="text-primary-foreground font-semibold">Registration Statement: </strong>
            Avon Angels Home Care is currently applying for registration with the Care Quality Commission (CQC). The organisation is not currently CQC registered. Regulated activities will only commence once the necessary registration has been granted.
          </p>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-body text-primary-foreground/45">
            © {new Date().getFullYear()} Avon Angels Home Care. All rights reserved.
          </p>
          <motion.button
            whileHover={{ scale: 1.15, y: -4, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground/50 hover:text-accent hover:bg-primary-foreground/20 transition-colors relative group"
            aria-label="Scroll to top"
          >
            <div className="absolute -inset-1 rounded-full bg-accent/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
            <ArrowUp className="w-4 h-4 relative" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
