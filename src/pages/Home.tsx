import MainLayout from "../components/layout/MainLayout";
import HeroSection from "../components/hero/HeroSection";
import AboutSection from "../components/home/AboutSection";
import ServicesSection from "../components/home/ServicesSection";
import FeaturesSection from "../components/home/FeaturesSection";
import FeaturedProperties from "../components/home/FeaturedProperties";
import CTASection from "../components/home/CTASection";
import ContactSection from "../components/home/ContactSection";

export default function Home() {
  return (
    <MainLayout>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <FeaturesSection />
      <FeaturedProperties />
      <CTASection />
      <ContactSection />
    </MainLayout>
  );
}
