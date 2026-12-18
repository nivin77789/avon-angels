import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustMarquee from "@/components/TrustMarquee";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhoWeSupportSection from "@/components/WhoWeSupportSection";
import ScrollProgress from "@/components/ScrollProgress";
import SEOHead from "@/components/SEOHead";
import ChristmasSnowfall from "@/components/ChristmasSnowfall";

// Lazy-load sections below the fold for optimal performance
const WhyChooseSection = lazy(() => import("@/components/WhyChooseSection"));
const ValuesSection = lazy(() => import("@/components/ValuesSection"));
const HomeInsightsSection = lazy(() => import("@/components/HomeInsightsSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const Footer = lazy(() => import("@/components/Footer"));

// Interactive widgets loaded lazily
const Chatbot = lazy(() => import("@/components/Chatbot"));
const WhatsAppWidget = lazy(() => import("@/components/WhatsAppWidget"));
const LeadPopupModal = lazy(() => import("@/components/LeadPopupModal"));

const Index = () => (
  <>
    <SEOHead
      title="Avon Angels Home Care | Compassionate Home Care Services"
      description="Discover Avon Angels Home Care, providing compassionate and personalised home care services for adults living with dementia and mental health needs. Explore our support services and contact our team."
      path="/"
      breadcrumbs={[{ name: "Home", path: "/" }]}
    />
    <ChristmasSnowfall />
    <ScrollProgress />
    <Header />
    <main>
      <HeroSection />
      <TrustMarquee />
      <AboutSection />
      <ServicesSection />
      <WhoWeSupportSection />

      <Suspense fallback={null}>
        <WhyChooseSection />
        <ValuesSection />
        <HomeInsightsSection />
        <CTASection festive />
      </Suspense>
    </main>

    <Suspense fallback={null}>
      <Footer />
      <Chatbot />
      <WhatsAppWidget />
      <LeadPopupModal />
    </Suspense>
  </>
);

export default Index;
