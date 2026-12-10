import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { Heart, Compass, Shield, ShieldCheck, Scale, Users } from "lucide-react";
import { motion } from "framer-motion";

const approachPillars = [
  {
    icon: Compass,
    title: "Promoting Independence",
    paragraphs: [
      "We believe that supporting independence is an important part of maintaining confidence and quality of life.",
      "Our approach will encourage adults to participate in their everyday activities and retain control over their personal decisions wherever possible.",
    ],
  },
  {
    icon: Shield,
    title: "Dignity and Respect",
    paragraphs: [
      "Every adult deserves to be treated with dignity, kindness and respect.",
      "We aim to protect privacy, respect personal preferences and provide support in a sensitive and appropriate manner.",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Safeguarding and Safety",
    paragraphs: [
      "The safety and welfare of adults will be central to our proposed service.",
      "We are committed to developing appropriate safeguarding procedures and practices to help protect adults from abuse, neglect, exploitation and avoidable harm.",
    ],
  },
  {
    icon: Scale,
    title: "Equality and Inclusion",
    paragraphs: [
      "We believe everyone has the right to receive fair and respectful treatment.",
      "We aim to provide an inclusive service that respects different backgrounds, beliefs, cultures, identities and personal circumstances.",
    ],
  },
  {
    icon: Users,
    title: "Working with Families and Professionals",
    paragraphs: [
      "Where appropriate and with the necessary consent and information-sharing arrangements, we aim to work alongside families, representatives and relevant health and social care professionals to support the wellbeing of adults.",
    ],
  },
];

const OurApproachPage = () => {
  return (
    <>
      <SEOHead
        title="Our Person-Centred Approach & Safeguarding | Avon Angels Home Care"
        description="Discover how Avon Angels Home Care places adults at the centre of care through promoting independence, dignity, safeguarding, equality and collaboration with families."
        path="/our-approach"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our Approach", path: "/our-approach" },
        ]}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Our Approach"
        title="Putting People at the Centre"
        highlight="of Everything We Do"
        description="We believe that every adult should receive support that reflects their individual needs, preferences and circumstances."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Our Approach" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Our Services"
        secondaryCtaLink="/services"
      />

      {/* Section 1: Person-Centred Support */}
      <section className="py-16 sm:py-24 bg-card border-b border-border/60">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto p-8 sm:p-12 rounded-3xl section-green-light border border-primary/15 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
              <Heart className="w-7 h-7" />
            </div>
            <span className="inline-block text-xs font-body font-semibold text-primary uppercase tracking-wider mb-2">
              Section 1: Person-Centred Support
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-5">
              Putting People at the Centre of <span className="text-gradient">Everything We Do</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base lg:text-lg font-body text-muted-foreground leading-relaxed">
              <p>
                We believe that every adult should receive support that reflects their individual needs, preferences and circumstances.
              </p>
              <p>
                Our proposed approach is based on understanding each person as an individual rather than focusing only on their care needs.
              </p>
              <p className="text-foreground/90 font-medium">
                We aim to involve adults in decisions about their support, respect their choices and encourage them to remain as independent as possible.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Sections 2–6 */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {approachPillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.08 * i, duration: 0.5 }}
                className="p-7 sm:p-8 rounded-3xl bg-card border border-border/70 hover:border-primary/40 hover:shadow-lg transition-all duration-300 flex flex-col"
              >
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-5">
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold text-foreground mb-3">
                  {pillar.title}
                </h3>
                <div className="space-y-3 text-sm font-body text-muted-foreground leading-relaxed">
                  {pillar.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </motion.div>
            ))}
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

export default OurApproachPage;
