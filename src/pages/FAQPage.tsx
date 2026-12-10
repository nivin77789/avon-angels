import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import FAQSection, { faqItems } from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { SITE_URL } from "@/data/siteConfig";
import { MessageCircle, Phone, HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const FAQPage = () => {
  const faqSchema = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/faq#faq`,
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <>
      <SEOHead
        title="Frequently Asked Questions (FAQs) | Avon Angels Home Care"
        description="Read clear answers to common questions about Avon Angels Home Care, our dementia companionship and mental health support, service areas and enquiry process."
        path="/faq"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faq" },
        ]}
        schema={faqSchema}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Frequently Asked Questions"
        title="Frequently Asked"
        highlight="Questions"
        description="Find clear answers about Avon Angels Home Care, our home support services, the adults we support, and how to contact our team."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "FAQs" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Our Services"
        secondaryCtaLink="/services"
      />

      {/* Main FAQ Accordion Component */}
      <FAQSection />

      {/* Have a Question Box */}
      <section className="py-16 bg-card border-t border-border/60">
        <div className="container">
          <div className="max-w-3xl mx-auto p-8 sm:p-10 rounded-3xl bg-background border border-border/80 shadow-md text-center">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-5">
              <HelpCircle className="w-7 h-7" />
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-3">
              Would You Like to Make an Enquiry?
            </h3>
            <p className="text-xs sm:text-sm font-body text-muted-foreground max-w-xl mx-auto mb-7 leading-relaxed">
              You can contact our team to discuss our proposed services, explore our{" "}
              <Link to="/areas" className="text-primary font-semibold hover:underline">
                areas covered
              </Link>
              , or read our{" "}
              <Link to="/blog" className="text-primary font-semibold hover:underline">
                care advice guides
              </Link>
              .
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Button asChild size="lg" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20ba59] text-white rounded-xl font-semibold">
                <a href="https://wa.me/447500111987" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-4 h-4 mr-2" /> Message on WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-xl font-semibold">
                <a href="tel:+447500111987">
                  <Phone className="w-4 h-4 mr-2 text-primary" /> Call +44 7500 111987
                </a>
              </Button>
              <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto rounded-xl font-medium">
                <Link to="/contact">
                  Contact Form <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </Button>
            </div>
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

export default FAQPage;
