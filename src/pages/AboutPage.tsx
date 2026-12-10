import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { ShieldCheck, Heart, Compass, Eye, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import aboutImg from "@/assets/about-team.webp";

const commitments = [
  "Safe and appropriate support.",
  "Dignity and respect.",
  "Equality and inclusion.",
  "Person-centred planning.",
  "Safeguarding and protection.",
  "Continuous improvement.",
  "Effective communication.",
];

const AboutPage = () => {
  return (
    <>
      <SEOHead
        title="About Us | Mission, Vision & Values | Avon Angels Home Care"
        description="Learn about Avon Angels Home Care, our mission, vision, person-centred philosophy of care, and commitment to supporting dignity and independence for adults."
        path="/about"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="About Avon Angels Home Care"
        title="About"
        highlight="Us"
        description="Avon Angels Home Care is an organisation being developed with the aim of providing compassionate domiciliary care services to adults in their own homes."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "About Us" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Discover Our Services"
        secondaryCtaLink="/services"
      />

      {/* Section 1: About Avon Angels Home Care */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden shadow-xl border border-border/60"
            >
              <img
                src={aboutImg}
                alt="Avon Angels Home Care compassionate support in the comfort of home"
                width={1920}
                height={1059}
                className="w-full h-[300px] sm:h-[400px] object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 to-transparent" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
                About Avon Angels Home Care
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-5">
                About <span className="text-gradient">Us</span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
                <p>
                  Avon Angels Home Care is an organisation being developed with the aim of providing compassionate domiciliary care services to adults in their own homes.
                </p>
                <p>
                  We believe that everyone should have the opportunity to live with dignity, independence and choice, regardless of their age or personal circumstances.
                </p>
                <p>
                  Our proposed services will focus particularly on supporting adults living with dementia and those experiencing mental health challenges.
                </p>
                <p className="text-foreground/90 font-medium">
                  We understand that every person has a different story, different needs and different expectations. This is why we aim to develop a service that places the person at the centre of all support.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2 & 3: Our Mission & Our Vision */}
      <section className="py-16 sm:py-24 bg-card border-b border-border/60">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* Section 2: Our Mission */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-7 sm:p-10 rounded-3xl bg-background border border-border/70 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <span className="text-xs font-body font-semibold text-primary uppercase tracking-wider">
                Our Mission
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mt-1 mb-4">
                Our Mission
              </h2>
              <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
                <p>
                  Our mission is to provide compassionate, personalised and respectful support that promotes independence, dignity and quality of life.
                </p>
                <p>
                  We aim to understand the individual needs of every adult and develop appropriate support that enables them to remain as independent as possible within their own homes.
                </p>
              </div>
            </motion.div>

            {/* Section 3: Our Vision */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="p-7 sm:p-10 rounded-3xl bg-background border border-border/70 hover:border-primary/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs font-body font-semibold text-primary uppercase tracking-wider">
                Our Vision
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mt-1 mb-4">
                Our Vision
              </h2>
              <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
                <p>
                  Our vision is to become a trusted domiciliary care provider, recognised for delivering person-centred support and making a positive difference to the lives of adults and their families.
                </p>
                <p>
                  We aim to build a service where compassion, respect, accountability and quality are at the heart of everything we do.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 4 & 5: Our Philosophy of Care & Our Commitment */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Section 4: Our Philosophy of Care */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-7 sm:p-10 rounded-3xl section-green-light border border-primary/15"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
                <Heart className="w-3.5 h-3.5" /> Our Philosophy of Care
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-5">
                Every Person <span className="text-gradient">Matters</span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
                <p className="font-medium text-foreground/90">
                  We believe that good support begins with understanding the person.
                </p>
                <p>
                  Our philosophy is based on recognising individual needs, respecting personal choices and supporting adults to maintain control over their lives.
                </p>
                <p>
                  We aim to promote independence rather than create unnecessary dependence, ensuring that adults are encouraged to participate in decisions about their everyday lives.
                </p>
              </div>
            </motion.div>

            {/* Section 5: Our Commitment */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="p-7 sm:p-10 rounded-3xl bg-card border border-border/80 shadow-md"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-body font-semibold mb-4">
                <ShieldCheck className="w-3.5 h-3.5" /> Our Commitment
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-3">
                Our Commitment
              </h2>
              <p className="text-sm sm:text-base font-body text-muted-foreground mb-6">
                We are committed to developing a service that promotes:
              </p>
              <div className="space-y-3">
                {commitments.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm sm:text-base font-body text-foreground/85 font-medium">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default AboutPage;
