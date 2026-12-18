import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const faqItems = [
  {
    q: "1. What is Avon Angels Home Care?",
    a: "Avon Angels Home Care provides compassionate, person-centred non-medical home support services to adults in their own homes across Stratford-upon-Avon and Warwickshire, with a particular focus on dementia companionship and mental health support.",
  },
  {
    q: "2. Which age groups do you support?",
    a: "Our support services are intended for adults aged 18–65 and adults aged 65 and above.",
  },
  {
    q: "3. Do you provide dementia companionship and support?",
    a: "Yes. Supporting adults living with dementia through compassionate companionship, familiar daily routines, reassurance and memory-stimulating activities is one of our core specialist areas.",
  },
  {
    q: "4. Do you support adults with mental health needs?",
    a: "Yes. Mental health wellbeing support is one of our main service areas, with a focus on listening, emotional encouragement, positive daily routines, confidence and independence.",
  },
  {
    q: "5. What daily living and companionship services do you provide?",
    a: "We provide friendly conversation, hobbies, community outings, meal preparation, shopping arrangements, light housekeeping and support maintaining a comfortable home environment.",
  },
  {
    q: "6. Can I enquire about your services?",
    a: "Yes. You can contact our team by phone or WhatsApp (+44 7500 111987), email (info@avonangelshomecare.com), or our online Contact Us form to discuss your needs and make an enquiry.",
  },
  {
    q: "7. Where are your services available?",
    a: "Our home support services are available across Stratford-upon-Avon, Warwick, Royal Leamington Spa, Kenilworth, Alcester and surrounding Warwickshire communities. Please contact us for further information.",
  },
  {
    q: "8. What is personalised home support?",
    a: "Personalised home support means adapting assistance around each adult's daily routines, privacy, cultural background, personal preferences and goals rather than using a one-size-fits-all approach.",
  },
  {
    q: "9. Can I enquire on behalf of an elderly parent or relative?",
    a: "Yes. Families and representatives are welcome to contact us to learn about our home support services, discuss options and ask questions on behalf of a loved one.",
  },
  {
    q: "10. What should families consider when choosing a home support provider?",
    a: "Important considerations include ensuring the support matches your relative's daily routines and preferences, understanding how individual choices and dignity are respected, and checking safeguarding, equality and staff training standards.",
  },
];

const FAQSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="faq" className="py-16 sm:py-24 bg-background relative overflow-hidden">
      <div
        className="absolute top-1/3 right-0 w-80 h-80 rounded-full pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.08), transparent 70%)" }}
      />

      <div className="container relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-body font-semibold mb-5">
            <motion.span className="w-2 h-2 rounded-full bg-primary" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
            FAQs
          </span>
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-foreground mb-4">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="font-body text-muted-foreground text-base sm:text-lg">
            Clear answers about our compassionate home support services, target support groups, service areas and enquiry process.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqItems.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card rounded-xl border border-border/60 hover:border-primary/30 px-6 overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                <AccordionTrigger className="font-display font-semibold text-foreground text-left hover:no-underline hover:text-primary py-5 transition-colors duration-300">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="font-body text-muted-foreground leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
