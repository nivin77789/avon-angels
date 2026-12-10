import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { SITE_EMAIL, SITE_NAME, SITE_PHONE } from "@/data/siteConfig";
import { ShieldCheck } from "lucide-react";

const PrivacyPolicyPage = () => {
  return (
    <>
      <SEOHead
        title="Privacy Policy | Avon Angels Home Care"
        description="Read how Avon Angels Home Care handles personal enquiry information, website storage preferences and your UK GDPR data protection rights."
        path="/privacy-policy"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy-policy" },
        ]}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Privacy & Data Protection"
        title="Privacy"
        highlight="Policy"
        description="We respect your privacy and handle personal information responsibly in accordance with UK GDPR and the Data Protection Act 2018."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Privacy Policy" },
        ]}
        primaryCtaText="Contact Us"
        primaryCtaLink="/contact"
        secondaryCtaText="Complaints Procedure"
        secondaryCtaLink="/complaints-policy"
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container max-w-4xl space-y-8 text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
          <div className="p-6 rounded-2xl bg-card border border-border/70 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
            <div>
              <h2 className="text-lg font-display font-bold text-foreground mb-1">1. Who We Are</h2>
              <p>
                {SITE_NAME} provides compassionate, person-centred home support services for adults across Stratford-upon-Avon and Warwickshire. For any data protection enquiries, please email <a href={`mailto:${SITE_EMAIL}`} className="text-primary underline">{SITE_EMAIL}</a> or telephone <a href="tel:+447500111987" className="text-primary underline">{SITE_PHONE}</a>.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              When you submit an enquiry through our Contact Us form or enquiry modal, we collect only the details you voluntarily provide:
            </p>
            <ul className="list-disc pl-6 space-y-1.5">
              <li>Full Name</li>
              <li>Email Address</li>
              <li>Telephone Number</li>
              <li>Enquiry Type and Your Message</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">3. How We Use Your Information</h2>
            <p>
              We use your submitted contact details solely to respond to your enquiry about our proposed services, answer your questions, and communicate with you as requested. We do not sell, rent or trade your personal information to third parties for marketing purposes.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">4. Cookies & Local Browser Storage</h2>
            <p>
              Our website uses essential browser storage (`localStorage`) to remember your cookie consent preference and avoid repeatedly displaying the initial enquiry modal once you have viewed or dismissed it. Optional analytics or non-essential cookies are not activated without your explicit consent.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-foreground mb-3">5. Data Security & Your Rights</h2>
            <p>
              Enquiry submissions are transmitted over HTTPS. Under UK data protection law, you have the right to request access to, correction of, or deletion of personal information you have submitted to us by contacting <a href={`mailto:${SITE_EMAIL}`} className="text-primary underline">{SITE_EMAIL}</a>.
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default PrivacyPolicyPage;
