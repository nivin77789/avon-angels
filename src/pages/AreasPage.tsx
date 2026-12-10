import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { areaLocations } from "@/data/areas";
import { ORG_ID, SITE_URL } from "@/data/siteConfig";
import { MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

const AreasPage = () => {
  const areaSchema = {
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/areas#collection`,
    name: "Areas Covered by Avon Angels Home Care",
    url: `${SITE_URL}/areas`,
    about: { "@id": ORG_ID },
    description:
      "Home support service coverage across Stratford-upon-Avon, Warwick, Royal Leamington Spa, Kenilworth, Alcester and surrounding Warwickshire communities.",
  };

  return (
    <>
      <SEOHead
        title="Areas We Cover in Warwickshire | Avon Angels Home Care"
        description="Explore Avon Angels Home Care's home support service coverage across Stratford-upon-Avon, Warwick, Royal Leamington Spa, Kenilworth, Alcester and Warwickshire villages."
        path="/areas"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Areas We Cover", path: "/areas" },
        ]}
        schema={areaSchema}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge="Local Service Coverage"
        title="Areas We Cover Across"
        highlight="Stratford-upon-Avon & Warwickshire"
        description="Avon Angels Home Care supports adults aged 18–65 and 65+ within our Warwickshire service area. Select a local town guide below to learn more."
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Areas We Cover" },
        ]}
        primaryCtaText="Contact Our Team"
        primaryCtaLink="/contact"
        secondaryCtaText="Explore Our Services"
        secondaryCtaLink="/services"
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-foreground mb-4">
              Local Guides Across <span className="text-gradient">Warwickshire</span>
            </h2>
            <p className="text-sm sm:text-base font-body text-muted-foreground leading-relaxed">
              Every community has different needs, from historic town centres to rural villages. Explore how our dementia companionship, mental health support, companionship and daily living support assist residents in your area.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areaLocations.map((area) => (
              <div
                key={area.slug}
                className="p-7 rounded-3xl bg-card border border-border/70 hover:border-primary/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-body font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                      {area.postcodePrefix}
                    </span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {area.name}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground leading-relaxed mb-4">
                    {area.summary}
                  </p>

                  <div className="space-y-2 mb-6">
                    {area.howWeSupportLocally.slice(0, 2).map((point) => (
                      <div key={point} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-xs font-body text-foreground/80">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-primary hover:underline pt-3 border-t border-border/50"
                >
                  View {area.name} Guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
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

export default AreasPage;
