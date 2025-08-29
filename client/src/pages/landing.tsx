import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import HeroSection from "@/components/sections/hero-section";
import TeamsSection from "@/components/sections/teams-section";
import ScheduleSection from "@/components/sections/schedule-section";
import NewsSection from "@/components/sections/news-section";
import ContactSection from "@/components/sections/contact-section";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <TeamsSection />
        <ScheduleSection />
        <NewsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
