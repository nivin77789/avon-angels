import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { SITE_EMAIL, SITE_PHONE } from "@/data/siteConfig";
import { MessageSquare } from "lucide-react";

const ComplaintsPolicyPage = () => {
  return (
    <>
      <SEOHead
        title="Complaints & Feedback Procedure | Avon Angels Home Care"
        description="Read Avon Angels Home Care's commitment to effective communication, safeguarding, continuous improvement and how to raise feedback or complaints."
        path="/complaints-policy"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Complaints Procedure", path: "/complaints-policy" },
        ]}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Openness & Accountability"
        title="Complaints & Feedback"
        highlight="Procedure"
        description="Effective communication, accountability and continuous improvement are central to Avon Angels Home Care. We welcome feedback and take every concern seriously."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Complaints Procedure" },
        ]}
        primaryCtaText="Contact Our Team"
        primaryCtaLink="/contact"
        secondaryCtaText="Privacy Policy"
        secondaryCtaLink="/privacy-policy"
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container max-w-4xl space-y-8 text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">1. Our Approach to Feedback and Concerns</h2>
            <p>
              We aim to build an open and accountable culture where adults, their families and representatives always feel safe raising questions, suggestions or concerns without fear of unfair treatment.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">2. How to Raise Feedback or a Concern</h2>
            <p className="mb-3">
              You can contact Avon Angels Home Care directly using our published contact channels:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Email: <a href={`mailto:${SITE_EMAIL}`} className="text-primary underline">{SITE_EMAIL}</a></li>
              <li>Telephone: <a href="tel:+447500111987" className="text-primary underline">{SITE_PHONE}</a></li>
              <li>Online via our <a href="/contact" className="text-primary underline">Contact Us form</a></li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">3. Safeguarding Commitment</h2>
            <p>
              The safety and welfare of adults is central to our service. Any safeguarding concern is treated as a top priority in line with appropriate safeguarding procedures and statutory guidance.
            </p>
          </div>

          <div className="p-6 rounded-2xl section-green-light border border-primary/15 flex items-start gap-3">
            <MessageSquare className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base font-display font-bold text-foreground mb-1">Continuous Improvement</h3>
              <p className="text-sm">
                Every enquiry and piece of feedback helps us strengthen our communication and maintain high standards of person-centred support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default ComplaintsPolicyPage;
