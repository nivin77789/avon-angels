import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { Users, HeartHandshake, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const group1Focus = [
  "Promoting independence and choice.",
  "Supporting emotional wellbeing.",
  "Encouraging confidence and self-esteem.",
  "Developing and maintaining daily living skills.",
  "Supporting social interaction.",
  "Respecting personal goals and aspirations.",
];

const group2Focus = [
  "Supporting independence.",
  "Promoting dignity and comfort.",
  "Assistance with daily living and meal preparation.",
  "Dementia-related companionship support.",
  "Encouraging social interaction.",
  "Supporting familiar routines.",
  "Promoting emotional wellbeing.",
];

const WhoWeSupportPage = () => {
  return (
    <>
      <SEOHead
        title="Who We Support: Adults Aged 18–65 & 65+ | Avon Angels Home Care"
        description="Avon Angels Home Care intends to support adults aged 18–65 and adults aged 65+ experiencing dementia, mental health challenges or difficulties managing daily independence."
        path="/who-we-support"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Who We Support", path: "/who-we-support" },
        ]}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Who We Support"
        title="Supporting Adults of"
        highlight="Different Ages and Needs"
        description="We intend to support adults across two age groups — helping both younger working-age adults and older adults maintain dignity, comfort and independence."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Who We Support" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Our Services"
        secondaryCtaLink="/services"
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container space-y-12">
          {/* Section 1: Adults aged 18–65 */}
          <motion.div
            id="adults-18-65"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="scroll-mt-32 p-7 sm:p-10 lg:p-12 rounded-3xl bg-card border border-border/70 shadow-md"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
                  <Users className="w-4 h-4" /> Adults Aged 18–65
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-5">
                  Supporting Adults Aged <span className="text-gradient">18–65</span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-6">
                  <p>
                    We aim to support adults aged 18–65 who may require assistance due to mental health challenges, dementia or other needs affecting their ability to manage everyday activities independently.
                  </p>
                  <p>
                    We recognise that adults within this age group may have different personal, social and emotional needs.
                  </p>
                  <p className="text-foreground/90 font-medium">
                    We aim to provide support that enables adults to remain involved in their everyday lives and maintain meaningful relationships.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-body font-semibold text-primary hover:underline"
                >
                  Enquire About Adult Support <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-5">
                <div className="p-6 sm:p-7 rounded-2xl bg-background border border-border/80">
                  <h3 className="text-base font-display font-bold text-foreground mb-4">
                    Our proposed approach will focus on:
                  </h3>
                  <div className="space-y-3">
                    {group1Focus.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-body text-foreground/85">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section 2: Adults aged 65+ */}
          <motion.div
            id="adults-65-plus"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="scroll-mt-32 p-7 sm:p-10 lg:p-12 rounded-3xl section-green-light border border-primary/15 shadow-md"
          >
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold mb-4">
                  <HeartHandshake className="w-4 h-4" /> Adults Aged 65+
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-bold text-foreground mb-5">
                  Supporting Adults Aged <span className="text-gradient">65 and Above</span>
                </h2>
                <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-6">
                  <p>
                    As people grow older, their support needs may change. Some adults may benefit from friendly companionship, assistance with everyday household routines or compassionate support when living with conditions such as dementia.
                  </p>
                  <p>
                    Our service provides older adults with respectful and compassionate support that recognises their individual needs and preferences.
                  </p>
                  <p className="text-foreground/90 font-medium">
                    We believe that age should never affect a person's right to choice, dignity and respect.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-sm font-body font-semibold text-primary hover:underline"
                >
                  Speak with Our Team <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="lg:col-span-5">
                <div className="p-6 sm:p-7 rounded-2xl bg-card border border-border/80">
                  <h3 className="text-base font-display font-bold text-foreground mb-4">
                    Our approach will focus on:
                  </h3>
                  <div className="space-y-3">
                    {group2Focus.map((item) => (
                      <div key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-sm font-body text-foreground/85">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default WhoWeSupportPage;
