import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TrustMarquee from "@/components/TrustMarquee";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import WhoWeSupportSection from "@/components/WhoWeSupportSection";
import ScrollProgress from "@/components/ScrollProgress";

// Lazy-load sections below the fold for optimal performance
const WhyChooseSection = lazy(() => import("@/components/WhyChooseSection"));
const ValuesSection = lazy(() => import("@/components/ValuesSection"));
const CTASection = lazy(() => import("@/components/CTASection"));
const Footer = lazy(() => import("@/components/Footer"));

// Interactive widgets loaded lazily
const Chatbot = lazy(() => import("@/components/Chatbot"));
const WhatsAppWidget = lazy(() => import("@/components/WhatsAppWidget"));
const LeadPopupModal = lazy(() => import("@/components/LeadPopupModal"));

const Index = () => (
  <>
    <ScrollProgress />
    <Header />
    <HeroSection />
    <TrustMarquee />
    <AboutSection />
    <ServicesSection />
    <WhoWeSupportSection />

    <Suspense fallback={null}>
      <WhyChooseSection />
      <ValuesSection />
      <CTASection />
      <Footer />
      <Chatbot />
      <WhatsAppWidget />
      <LeadPopupModal />
    </Suspense>
  </>
);

export default Index;
