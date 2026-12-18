import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { ORG_ID, SITE_URL } from "@/data/siteConfig";
import { Phone, MessageCircle, Mail, MapPin } from "lucide-react";

const contactCards = [
  {
    icon: Phone,
    title: "Telephone",
    detail: "+44 7500 111987",
    subtext: "Call us to discuss our home support services.",
    href: "tel:+447500111987",
    action: "Call Now",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    detail: "+44 7500 111987",
    subtext: "Message our team directly with your questions or enquiry.",
    href: "https://wa.me/447500111987",
    action: "Chat on WhatsApp",
    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: Mail,
    title: "Email",
    detail: "info@avonangelshomecare.com",
    subtext: "Send enquiries regarding our services or support needs.",
    href: "mailto:info@avonangelshomecare.com",
    action: "Send Email",
    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: MapPin,
    title: "Address",
    detail: "Arden Court, Arden Street",
    subtext: "Stratford-Upon-Avon, England, CV37 6NT",
    href: undefined,
    action: undefined,
    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
];

const ContactPage = () => {
  const contactPageSchema = {
    "@type": "ContactPage",
    "@id": `${SITE_URL}/contact#contactpage`,
    url: `${SITE_URL}/contact`,
    name: "Contact Avon Angels Home Care",
    mainEntity: { "@id": ORG_ID },
  };

  return (
    <>
      <SEOHead
        title="Contact Us & Make an Enquiry | Avon Angels Home Care"
        description="Get in touch with Avon Angels Home Care by telephone (+44 7500 111987), WhatsApp, email (info@avonangelshomecare.com) or visit Arden Court, Arden Street, Stratford-Upon-Avon, CV37 6NT."
        path="/contact"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
        schema={contactPageSchema}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Contact Us"
        title="We Are Here to"
        highlight="Hear From You"
        description="Whether you are looking for information about our proposed services or would like to make an enquiry on behalf of a loved one, we would be pleased to hear from you."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Contact Us" },
        ]}
        primaryCtaText="Call +44 7500 111987"
        primaryCtaLink="tel:+447500111987"
        secondaryCtaText="WhatsApp Us"
        secondaryCtaLink="https://wa.me/447500111987"
      />

      {/* Quick Contact Cards */}
      <section className="py-14 bg-card border-b border-border/60">
        <div className="container">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {contactCards.map((c) => (
              <div
                key={c.title}
                className="p-6 rounded-2xl bg-background border border-border/70 hover:border-emerald-500/40 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <c.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-display font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {c.title}
                  </h3>
                  <div className="text-sm font-body font-semibold text-primary mb-2">
                    {c.detail}
                  </div>
                  <p className="text-xs font-body text-muted-foreground leading-relaxed mb-4">
                    {c.subtext}
                  </p>
                </div>

                {c.href && c.action && (
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center text-xs font-body font-semibold text-primary hover:text-emerald-500 transition-colors mt-2"
                  >
                    {c.action} →
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Enquiry Form Section */}
      <ContactSection />

      <Footer />
      <Chatbot />
      <WhatsAppWidget />
    </>
  );
};

export default ContactPage;
