import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "1. What is Avon Angels Home Care?",
    a: "Avon Angels Home Care is an organisation preparing to provide domiciliary care services to adults in their own homes, with a particular focus on dementia care and mental health support.",
  },
  {
    q: "2. Which age groups will you support?",
    a: "Our proposed service is intended for adults aged 18–65 and adults aged 65 and above.",
  },
  {
    q: "3. Do you provide dementia care?",
    a: "Dementia care is one of our proposed specialist areas. We aim to support adults living with dementia through compassionate, individualised support.",
  },
  {
    q: "4. Do you support adults with mental health needs?",
    a: "Yes. Mental health support is one of our proposed service areas, with a focus on promoting emotional wellbeing, confidence and independence.",
  },
  {
    q: "5. Will you provide personal care?",
    a: "Personal care is included within our proposed service model, subject to obtaining the necessary CQC registration.",
  },
  {
    q: "6. Are you CQC registered?",
    a: "Avon Angels Home Care is currently applying for registration with the Care Quality Commission (CQC). We are not yet a CQC-registered provider.",
  },
  {
    q: "7. Can I enquire about your services?",
    a: "Yes. You can contact our team to discuss our proposed services and make an enquiry.",
  },
  {
    q: "8. Where will your services be available?",
    a: "Our proposed services will be available within our designated geographical service area. Please contact us for further information.",
  },
  {
    q: "9. When will services commence?",
    a: "Regulated personal care services will only commence once the necessary CQC registration has been granted and the organisation is ready to operate.",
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
            Clear information about our proposed domiciliary care services and CQC registration status.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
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
