import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import { Brain, Sparkles, HandHeart, Users, Home, CheckCircle2, ArrowRight, ShieldAlert } from "lucide-react";
import { Link } from "react-router-dom";

const proposedServices = [
  {
    id: "dementia-care",
    number: "01",
    badge: "Dementia Care",
    icon: Brain,
    heading: "Compassionate Support for Adults Living with Dementia",
    paragraphs: [
      "Living with dementia can bring changes to memory, communication, understanding and everyday routines. We recognise that these changes can affect both adults and their families.",
      "At Avon Angels Home Care, our proposed dementia care service aims to provide compassionate and individualised support that recognises each person's abilities, preferences and circumstances.",
      "We understand the importance of familiarity, patience and reassurance when supporting someone living with dementia.",
    ],
    listTitle: "Our proposed support includes:",
    items: [
      "Assistance with everyday routines.",
      "Support with personal care.",
      "Encouraging independence and existing abilities.",
      "Providing reassurance and emotional support.",
      "Encouraging meaningful activities.",
      "Supporting communication and social interaction.",
      "Promoting dignity and personal choice.",
    ],
    closingLabel: "Our aim:",
    closingText:
      "To help adults living with dementia feel safe, respected, valued and supported in their own homes.",
  },
  {
    id: "mental-health-support",
    number: "02",
    badge: "Mental Health Support",
    icon: Sparkles,
    heading: "Supporting Mental Health and Emotional Wellbeing",
    paragraphs: [
      "Mental health can influence how a person thinks, feels and manages everyday life. We recognise that every person's experience is different and that appropriate support can play an important role in promoting wellbeing.",
      "Our proposed mental health support service aims to help adults maintain their independence, confidence and involvement in everyday activities.",
    ],
    listTitle: "Our proposed support includes:",
    items: [
      "Emotional support and understanding.",
      "Encouraging positive daily routines.",
      "Promoting independence and confidence.",
      "Supporting social interaction.",
      "Encouraging participation in meaningful activities.",
      "Supporting individuals to maintain their daily living skills.",
      "Working alongside relevant professionals where appropriate.",
    ],
    closingLabel: "Our aim:",
    closingText:
      "To promote emotional wellbeing, confidence and independence through respectful and person-centred support.",
  },
  {
    id: "personal-care",
    number: "03",
    badge: "Personal Care",
    icon: HandHeart,
    heading: "Personal Care with Dignity and Respect",
    paragraphs: [
      "We recognise that some adults may require assistance with personal care activities to maintain their health, comfort and everyday wellbeing.",
      "Our proposed personal care service will focus on providing support in a respectful and sensitive manner, protecting privacy and encouraging independence wherever possible.",
    ],
    listTitle: "Proposed areas of support include:",
    items: [
      "Assistance with washing and bathing.",
      "Dressing and undressing.",
      "Personal hygiene.",
      "Toileting and continence support.",
      "Assistance with grooming.",
      "Support with everyday personal routines.",
    ],
    closingLabel: "",
    closingText: "Every person's preferences and dignity will remain central to the support provided.",
  },
  {
    id: "companionship-support",
    number: "04",
    badge: "Companionship Support",
    icon: Users,
    heading: "Meaningful Connections and Companionship",
    paragraphs: [
      "Social interaction and meaningful relationships are important aspects of emotional wellbeing.",
      "Our proposed companionship service aims to help adults feel connected, valued and involved in their communities.",
    ],
    listTitle: "Proposed support includes:",
    items: [
      "Friendly conversation.",
      "Social interaction.",
      "Encouragement to participate in hobbies.",
      "Support with meaningful activities.",
      "Reducing feelings of loneliness and isolation.",
      "Encouraging confidence and independence.",
    ],
    closingLabel: "",
    closingText: "",
  },
  {
    id: "daily-living-support",
    number: "05",
    badge: "Daily Living Support",
    icon: Home,
    heading: "Helping with Everyday Living",
    paragraphs: [
      "We understand that everyday activities can sometimes become challenging without the right assistance.",
      "Our proposed daily living support aims to help adults maintain their routines and continue living comfortably in their own homes.",
    ],
    listTitle: "Proposed support includes:",
    items: [
      "Meal preparation.",
      "Assistance with everyday household routines.",
      "Support with shopping arrangements.",
      "Encouraging healthy daily routines.",
      "Assistance with maintaining a comfortable home environment.",
    ],
    closingLabel: "",
    closingText: "",
  },
];

const ServicesPage = () => {
  return (
    <>
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Our Proposed Services"
        title="How We Can"
        highlight="Support You"
        description="Our proposed domiciliary care services will focus on providing personalised support to adults aged 18 and above in the comfort and familiarity of their own homes."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Our Services" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Who We Support"
        secondaryCtaLink="/who-we-support"
      />

      {/* Quick jump navigation */}
      <section className="py-5 bg-card border-b border-border/60 sticky top-[68px] z-30 backdrop-blur-md">
        <div className="container">
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {proposedServices.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-body font-medium bg-background border border-border/80 hover:border-primary hover:text-primary transition-colors"
              >
                <s.icon className="w-3.5 h-3.5 text-primary" />
                {s.badge}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Sections */}
      <section className="py-16 sm:py-24 bg-background">
        <div className="container space-y-12 sm:space-y-16">
          {proposedServices.map((service, index) => {
            const Icon = service.icon;
            const isAlt = index % 2 === 1;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`scroll-mt-36 rounded-3xl p-7 sm:p-10 lg:p-12 border border-border/70 shadow-md transition-all duration-300 ${
                  isAlt ? "section-green-light" : "bg-card"
                }`}
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-body font-semibold">
                        {service.number}. {service.badge}
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-5 leading-tight">
                      {service.heading}
                    </h2>

                    <div className="space-y-4 text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-6">
                      {service.paragraphs.map((p, idx) => (
                        <p key={idx}>{p}</p>
                      ))}
                    </div>

                    {service.closingText && (
                      <div className="p-4 sm:p-5 rounded-2xl bg-primary/5 border border-primary/15 text-sm sm:text-base font-body text-foreground/90">
                        {service.closingLabel && (
                          <strong className="text-primary font-semibold mr-1.5">
                            {service.closingLabel}
                          </strong>
                        )}
                        {service.closingText}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5">
                    <div className="p-6 sm:p-7 rounded-2xl bg-background border border-border/80 shadow-xs">
                      <h3 className="text-sm sm:text-base font-display font-bold text-foreground mb-4">
                        {service.listTitle}
                      </h3>
                      <div className="space-y-3 mb-6">
                        {service.items.map((item) => (
                          <div key={item} className="flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm font-body text-foreground/85 leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="pt-4 border-t border-border/60 flex items-center justify-between">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-body font-semibold text-primary hover:underline"
                        >
                          Make an Enquiry <ArrowRight className="w-4 h-4" />
                        </Link>
                        <a
                          href={`https://wa.me/447500111987?text=${encodeURIComponent(
                            `Hello Avon Angels Home Care, I would like to enquire about your proposed ${service.badge} service.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-body font-semibold text-[#25D366] hover:underline"
                        >
                          WhatsApp Us
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* CQC Notice Banner */}
          <div className="p-5 sm:p-6 rounded-2xl bg-card border border-amber-500/30 flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-body text-muted-foreground leading-relaxed">
              Avon Angels Home Care is currently applying for registration with the Care Quality Commission (CQC). The organisation is not currently CQC registered. Regulated activities will only commence once the necessary registration has been granted.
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

export default ServicesPage;
