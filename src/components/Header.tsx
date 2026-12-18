import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronDown, ArrowRight, MessageCircle, ShieldCheck, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";
import AccessibilityWidget from "./AccessibilityWidget";
import avonLogo from "@/assets/avon_angels.webp";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { SantaClausVector, NewYearSparkleVector } from "./SantaClausVector";

const fairyLights = [
  { color: "#EF4444", delay: "0s" },
  { color: "#FBBF24", delay: "0.4s" },
  { color: "#10B981", delay: "0.8s" },
  { color: "#EF4444", delay: "1.2s" },
  { color: "#FBBF24", delay: "0.3s" },
  { color: "#10B981", delay: "0.9s" },
  { color: "#EF4444", delay: "1.5s" },
  { color: "#FBBF24", delay: "0.6s" },
  { color: "#10B981", delay: "1.1s" },
  { color: "#EF4444", delay: "0.2s" },
  { color: "#FBBF24", delay: "1.4s" },
  { color: "#10B981", delay: "0.7s" },
];

const HollyAccent = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="flex-shrink-0">
    <path d="M12 12C9 8 4 8 3 12c3 1 5 3 9 0z" fill="#059669" />
    <path d="M12 12c3-4 8-4 9 0-3 1-5 3-9 0z" fill="#10B981" />
    <circle cx="10.5" cy="13.5" r="2" fill="#DC2626" />
    <circle cx="13.5" cy="13.5" r="2" fill="#EF4444" />
    <circle cx="12" cy="11.5" r="1.8" fill="#B91C1C" />
  </svg>
);

const navItems = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  {
    label: "Our Services",
    path: "/services",
    sub: [
      { name: "Dementia Support", path: "/services#dementia-care" },
      { name: "Mental Health Support", path: "/services#mental-health-support" },
      { name: "Companionship Support", path: "/services#companionship-support" },
      { name: "Daily Living Support", path: "/services#daily-living-support" },
    ],
  },
  { label: "Who We Support", path: "/who-we-support" },
  { label: "Our Approach", path: "/our-approach" },
  { label: "Our Team", path: "/team" },
  { label: "FAQs", path: "/faq" },
  { label: "Contact Us", path: "/contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    let ticking = false;
    let lastY = 0;

    const onScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastY) < 10 && (currentY > 30) === (lastY > 30)) {
        return;
      }
      lastY = currentY;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(currentY > 30);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isCurrentPage = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path || location.pathname.startsWith(path);
  };

  const handleNavClick = (path: string) => {
    navigate(path);
    setOpen(false);
    setDropdown(null);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-3"
        }`}
      >
        {/* Navbar container with festive Christmas glass effect */}
        <div className={`container transition-all duration-500 ${scrolled ? "max-w-6xl" : ""}`}>
          <div
            className={`relative flex items-center justify-between transition-all duration-500 rounded-2xl px-5 ${
              scrolled
                ? "bg-card/90 backdrop-blur-2xl shadow-lg border border-amber-400/35 h-14"
                : "xl:bg-gradient-to-r xl:from-emerald-950/60 xl:via-foreground/30 xl:to-red-950/50 xl:backdrop-blur-xl xl:border xl:border-amber-300/30 h-14 xl:h-16"
            }`}
          >
            {/* Festive Fairy Lights Trim along top edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-[3px] left-6 right-6 flex items-center justify-between overflow-hidden"
            >
              <div className="absolute top-[2px] left-0 right-0 h-[1px] bg-amber-300/35" />
              {fairyLights.map((light, idx) => (
                <span
                  key={idx}
                  className="christmas-twinkle relative w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: light.color,
                    boxShadow: `0 0 7px 1px ${light.color}`,
                    animationDelay: light.delay,
                  }}
                />
              ))}
            </div>

            {/* Logo with holly, Santa Claus & New Year 2027 accent */}
            <Link
              to="/"
              className="flex items-center gap-1.5 group"
            >
              <img src={avonLogo} alt="Avon Angels Home Care Logo" width={48} height={40} className="h-10 w-auto" />
              <HollyAccent />
              <SantaClausVector className="w-9 h-10 flex-shrink-0 drop-shadow-sm" />
              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/15 border border-amber-300/40 text-[10px] font-display font-bold text-amber-400 tracking-wide">
                <NewYearSparkleVector className="w-3.5 h-3.5" />
                2027
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden xl:flex items-center gap-0.5">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.sub && setDropdown(item.label)}
                  onMouseLeave={() => setDropdown(null)}
                >
                  <button
                    onClick={() => handleNavClick(item.path)}
                    className={`relative px-3 py-1.5 text-[13px] font-body font-medium rounded-lg transition-all duration-200 flex items-center gap-1 ${
                      isCurrentPage(item.path)
                        ? scrolled
                          ? "text-primary bg-primary/10 font-semibold"
                          : "text-primary-foreground bg-primary-foreground/20 font-semibold"
                        : scrolled
                          ? "text-foreground/70 hover:text-foreground hover:bg-muted"
                          : "text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10"
                    }`}
                  >
                    {item.label}
                    {item.sub && (
                      <motion.div animate={{ rotate: dropdown === item.label ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="w-3 h-3" />
                      </motion.div>
                    )}
                    {isCurrentPage(item.path) && (
                      <motion.div
                        layoutId="nav-active"
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full ${
                          scrolled ? "bg-primary" : "bg-accent"
                        }`}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>

                  {/* Dropdown for Services */}
                  <AnimatePresence>
                    {item.sub && dropdown === item.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 bg-card/95 backdrop-blur-xl rounded-xl shadow-xl border border-border/80 overflow-hidden p-1.5 z-50"
                      >
                        {item.sub.map((sub, j) => (
                          <button
                            key={sub.name}
                            onClick={() => handleNavClick(sub.path)}
                            className="flex items-center w-full text-left px-3 py-2 text-sm font-body text-foreground/75 hover:text-primary hover:bg-primary/5 rounded-lg transition-all duration-150 group"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary mr-2.5 transition-colors" />
                            {sub.name}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </nav>

            {/* Right side CTA & Quick Actions */}
            <div className="flex items-center gap-2">
              <AccessibilityWidget scrolled={scrolled} />

              {/* Quick Call Button on Mobile */}
              <a
                href="tel:+447500111987"
                className="lg:hidden flex items-center justify-center w-9 h-9 rounded-full bg-[#25D366] text-white shadow-md hover:bg-[#20ba59] active:scale-95 transition-all"
                aria-label="Call Avon Angels"
              >
                <Phone className="w-4 h-4" />
              </a>

              {/* Desktop CTA */}
              <div className="hidden lg:flex items-center gap-2">
                <Button
                  size="sm"
                  onClick={() => handleNavClick("/contact")}
                  className="bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 border border-amber-300/40 font-body text-xs px-4 py-2 rounded-full shadow-md font-semibold flex items-center gap-1.5 transition-all"
                >
                  <Snowflake className="w-3.5 h-3.5 text-amber-200" />
                  Get in Touch <ArrowRight className="w-3 h-3" />
                </Button>
              </div>

              {/* Mobile menu button */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setOpen(!open)}
                className={`xl:hidden flex items-center justify-center w-9 h-9 rounded-xl transition-colors ${
                  scrolled
                    ? "bg-muted text-foreground hover:bg-muted/80"
                    : "bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25"
                }`}
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={open ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile menu - full screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 xl:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute top-0 right-0 bottom-0 w-84 max-w-[88vw] bg-card/95 backdrop-blur-2xl shadow-2xl flex flex-col justify-between border-l border-border/80"
            >
              <div>
                <div className="flex items-center justify-between p-5 border-b border-border/80 bg-muted/30">
                  <div className="flex items-center gap-2.5">
                    <img src={avonLogo} alt="Avon Angels Home Care Logo" width={43} height={36} className="h-9 w-auto" />
                    <div>
                      <span className="text-[10px] font-body text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                        <ShieldCheck className="w-3 h-3" /> Compassionate Home Support
                      </span>
                    </div>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setOpen(false)}
                    className="w-9 h-9 rounded-xl bg-muted/80 hover:bg-muted flex items-center justify-center text-foreground transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                <div className="p-4 space-y-1 overflow-y-auto max-h-[calc(100vh-270px)]">
                  {navItems.map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.03 * i }}
                    >
                      <button
                        onClick={() => handleNavClick(item.path)}
                        className={`flex items-center justify-between w-full py-2.5 px-3.5 rounded-xl text-sm font-body font-medium transition-all ${
                          isCurrentPage(item.path)
                            ? "text-primary bg-primary/10 font-semibold shadow-xs"
                            : "text-foreground/75 hover:text-foreground hover:bg-muted/70"
                        }`}
                      >
                        {item.label}
                        {isCurrentPage(item.path) && (
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        )}
                      </button>
                      {item.sub && (
                        <div className="ml-4 border-l-2 border-primary/20 pl-3 space-y-0.5 mt-1 mb-1.5">
                          {item.sub.map((sub) => (
                            <button
                              key={sub.name}
                              onClick={() => handleNavClick(sub.path)}
                              className="block w-full text-left py-1.5 px-2 rounded-lg text-xs font-body text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors"
                            >
                              {sub.name}
                            </button>
                          ))}
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Bottom Quick Contact Dock inside mobile drawer */}
              <div className="p-4 border-t border-border/80 bg-card/90 space-y-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href="tel:+447500111987"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-primary/10 hover:bg-primary/15 text-primary text-xs font-semibold font-body transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call Carer
                  </a>
                  <a
                    href="https://wa.me/447500111987"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold font-body shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>

                <Button
                  onClick={() => handleNavClick("/contact")}
                  className="w-full bg-gradient-to-r from-red-600 to-rose-600 text-white hover:from-red-500 hover:to-rose-500 border border-amber-300/40 font-body text-xs h-10 rounded-xl shadow-md font-semibold"
                >
                  <Snowflake className="w-3.5 h-3.5 mr-1.5 text-amber-200" />
                  Contact Us <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
                <p className="text-[10px] text-center text-muted-foreground font-body">
                  Merry Christmas &amp; Happy New Year 2027 · Stratford-upon-Avon &amp; Warwickshire
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
