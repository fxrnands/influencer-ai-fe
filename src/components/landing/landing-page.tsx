"use client";

import { AnimatePresence } from "framer-motion";
import { useState } from "react";

import { AiMasterCourseSection } from "@/components/landing/ai-master-course-section";
import { CloneYourselfSection } from "@/components/landing/clone-yourself-section";
import { NicheSection } from "@/components/landing/niche-section";
import { HeroSection } from "@/components/hero/hero-section";
import { LoadingScreen } from "@/components/portfolio/loading-screen";

export function LandingPage() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading ? <LoadingScreen key="portfolio-loading" onComplete={() => setIsLoading(false)} /> : null}
      </AnimatePresence>

      <HeroSection />

      <div className="bg-studio text-ink">
        <CloneYourselfSection />
        <NicheSection />
        <AiMasterCourseSection />
      </div>
    </>
  );
}
