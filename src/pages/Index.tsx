import SIPDCNavbar from "@/components/SIPDCNavbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatsSection from "@/components/StatsSection";
import ServicesSection from "@/components/ServicesSection";
import ParksSection from "@/components/ParksSection";
import ShedsSection from "@/components/ShedsSection";
import IPSSection from "@/components/IPSSection";
import BoardSection from "@/components/BoardSection";
import IncentivesSection from "@/components/IncentivesSection";
import NewsSection from "@/components/NewsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import VideoSection from "@/components/VideoSection";
import GallerySection from "@/components/GallerySection";
import EventsSection from "@/components/EventsSection";
import SocialFeedsSection from "@/components/SocialFeedsSection";
import ContactSection from "@/components/ContactSection";
import SIPDCFooter from "@/components/SIPDCFooter";
import InvestForm from "@/components/InvestForm";
const Index = () => {
  return (
    <div className="min-h-screen">
      <SIPDCNavbar />
      <HeroSection />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <ParksSection />
      <ShedsSection />
      <IPSSection />
      <BoardSection />
      <IncentivesSection />
      <NewsSection />
      <TestimonialsSection />
      <VideoSection />
      <GallerySection />
      <EventsSection />
      <SocialFeedsSection />
      <ContactSection />
      <SIPDCFooter />
    </div>
  );
};

export default Index;
