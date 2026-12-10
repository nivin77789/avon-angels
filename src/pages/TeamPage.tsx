import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { GraduationCap, Heart, Users, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import teamImg from "@/assets/team.webp";

const trainingPriorities = [
  "Safeguarding adults.",
  "Dementia awareness.",
  "Mental health awareness.",
  "Equality and diversity.",
  "Health and safety.",
  "Food hygiene and safe meal preparation.",
  "Person-centred support.",
  "Communication skills.",
];

const TeamPage = () => {
  return (
    <>
      <SEOHead
        title="Our Team & Training Priorities | Avon Angels Home Care"
        description="Learn about Avon Angels Home Care's commitment to compassionate staff, training priorities in safeguarding, dementia and mental health awareness, and ongoing staff support."
        path="/team"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our Team", path: "/team" },
        ]}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Our Team"
        title="Compassionate People,"
        highlight="Meaningful Support"
        description="At Avon Angels Home Care, we aim to develop a team of compassionate, respectful and suitably trained staff who understand the importance of person-centred support."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Our Team" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Our Approach"
        secondaryCtaLink="/our-approach"
      />

      {/* Section 1: Our People */}
      <section className="py-16 sm:py-24 bg-background border-b border-border/60">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
                <Users className="w-4 h-4" /> Section 1: Our People
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-5 leading-tight">
                Compassionate People, <span className="text-gradient">Meaningful Support</span>
              </h2>
              <div className="space-y-4 text-sm sm:text-base lg:text-lg font-body text-muted-foreground leading-relaxed">
                <p>
                  We recognise that the quality of support depends on the people responsible for providing it.
                </p>
                <p>
                  At Avon Angels Home Care, we aim to develop a team of compassionate, respectful and suitably trained staff who understand the importance of person-centred support.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden bg-card border border-border/60 shadow-lg"
            >
              <img
                src={teamImg}
                alt="Dedicated care staff representing Avon Angels Home Care's values"
                width={1920}
                height={1048}
                className="w-full h-[320px] sm:h-[400px] object-contain bg-muted/20"
                loading="lazy"
                decoding="async"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2: Staff Training and Development */}
      <section className="py-16 sm:py-24 bg-card border-b border-border/60">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-3">
                <GraduationCap className="w-4 h-4" /> Section 2: Staff Training and Development
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-4">
                Staff Training and <span className="text-gradient">Development</span>
              </h2>
              <p className="text-sm sm:text-base font-body text-muted-foreground max-w-2xl mx-auto">
                We are committed to developing appropriate training and staff support arrangements to ensure that staff have the knowledge and skills relevant to their roles.
              </p>
            </div>

            <div className="p-7 sm:p-10 rounded-3xl bg-background border border-border/70 shadow-sm">
              <h3 className="text-base sm:text-lg font-display font-bold text-foreground mb-6">
                Our proposed training priorities include:
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {trainingPriorities.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-card border border-border/60"
                  >
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm font-body font-medium text-foreground/85">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our Commitment to Staff */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-3xl section-green-light border border-primary/15 text-center">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6" />
            </div>
            <span className="text-xs font-body font-semibold text-primary uppercase tracking-wider">
              Section 3: Our Commitment to Staff
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mt-2 mb-4">
              Our Commitment to Staff
            </h2>
            <p className="text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-3">
              We recognise the importance of supervision, professional development and ongoing learning.
            </p>
            <p className="text-sm sm:text-base font-body text-foreground/90 font-medium leading-relaxed">
              We aim to create an environment where staff feel supported, valued and confident in their responsibilities.
            </p>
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

export default TeamPage;
