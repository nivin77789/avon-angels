import Header from "@/components/Header";
import PageHero from "@/components/PageHero";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";
import WhatsAppWidget from "@/components/WhatsAppWidget";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import { getAreaBySlug, areaLocations } from "@/data/areas";
import { ORG_ID, SITE_URL } from "@/data/siteConfig";
import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";

const AreaDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const area = slug ? getAreaBySlug(slug) : undefined;

  if (!area) {
    return <NotFound />;
  }

  const areaServiceSchema = {
    "@type": "Service",
    "@id": `${SITE_URL}/areas/${area.slug}#service`,
    name: `Home Support Services in ${area.name}`,
    serviceType: "Non-Medical Home Support & Companionship",
    provider: { "@id": ORG_ID },
    areaServed: {
      "@type": "AdministrativeArea",
      name: `${area.name}, ${area.county}, UK`,
    },
    description: area.metaDescription,
  };

  return (
    <>
      <SEOHead
        title={area.metaTitle}
        description={area.metaDescription}
        path={`/areas/${area.slug}`}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Areas We Cover", path: "/areas" },
          { name: area.name, path: `/areas/${area.slug}` },
        ]}
        schema={areaServiceSchema}
      />
      <ScrollProgress />
      <Header />

      <PageHero
        badge={`${area.name} • ${area.county} (${area.postcodePrefix})`}
        title={area.heroTitle}
        highlight="Supporting Independent Living"
        description={area.summary}
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Areas We Cover", path: "/areas" },
          { label: area.name },
        ]}
        primaryCtaText="Enquire for This Area"
        primaryCtaLink="/contact"
        secondaryCtaText="Explore Our Services"
        secondaryCtaLink="/services"
      />

      <section className="py-16 sm:py-24 bg-background">
        <div className="container max-w-5xl space-y-10">
          <div className="p-7 sm:p-10 rounded-3xl bg-card border border-border/70 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-foreground mb-4">
              How Avon Angels Supports Adults in {area.name}
            </h2>
            <p className="text-sm sm:text-base font-body text-muted-foreground leading-relaxed mb-6">
              {area.localContext}
            </p>

            <h3 className="text-lg font-display font-semibold text-foreground mb-4">
              Areas of Local Support
            </h3>
            <div className="space-y-3 mb-8">
              {area.howWeSupportLocally.map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base font-body text-foreground/85">{point}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-border/60">
              <h3 className="text-sm font-display font-semibold text-foreground uppercase tracking-wider mb-3">
                Nearby Communities & Surrounding Areas
              </h3>
              <div className="flex flex-wrap gap-2">
                {area.nearbyVillages.map((v, i) => (
                  <span
                    key={`${v}-${i}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background border border-border/80 text-xs font-body text-foreground/80"
                  >
                    <MapPin className="w-3 h-3 text-primary" /> {v}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl section-green-light border border-primary/15">
              <h3 className="text-lg font-display font-bold text-foreground mb-2">
                Explore Our Support Services
              </h3>
              <p className="text-sm font-body text-muted-foreground mb-4">
                Read detailed information on dementia companionship, mental health support, companionship and daily living support.
              </p>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-body font-semibold text-primary hover:underline"
              >
                View All Services <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl bg-card border border-border/70">
              <h3 className="text-lg font-display font-bold text-foreground mb-2">
                Other Warwickshire Areas
              </h3>
              <div className="flex flex-wrap gap-2 mt-3">
                {areaLocations
                  .filter((a) => a.slug !== area.slug)
                  .map((other) => (
                    <Link
                      key={other.slug}
                      to={`/areas/${other.slug}`}
                      className="text-xs font-body font-medium px-3 py-1.5 rounded-full bg-background border border-border hover:border-primary hover:text-primary transition-colors"
                    >
                      {other.name}
                    </Link>
                  ))}
              </div>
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

export default AreaDetailPage;
