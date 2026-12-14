"use client";

import { useState } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { SolutionSection } from "@/components/landing/SolutionSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { DashboardDemoSection } from "@/components/landing/DashboardDemoSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { TestimonialsSection } from "@/components/landing/TestimonialsSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { ContactSection } from "@/components/landing/ContactSection";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  const [selectedTeamSize, setSelectedTeamSize] = useState("");

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <DashboardDemoSection />
        <PricingSection onSelectPlan={setSelectedTeamSize} />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection
          teamSize={selectedTeamSize}
          onTeamSizeChange={setSelectedTeamSize}
        />
      </main>
      <Footer />
    </div>
  );
}
