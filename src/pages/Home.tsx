import React, { Suspense, lazy, useEffect, useState } from "react";
import Hero from "../components/sections/Hero";
import WorldBackdrop from "../components/WorldBackdrop";

const EngineeringOS = lazy(() => import("../components/sections/EngineeringOS"));
const Projects = lazy(() => import("../components/sections/Projects"));
const Skills = lazy(() => import("../components/sections/Skills"));
const AboutTimeline = lazy(() => import("../components/sections/AboutTimeline"));
const ContactSection = lazy(() => import("../components/sections/ContactSection"));

const SectionFallback = () => (
  <div className="mx-auto min-h-[360px] max-w-6xl px-6 py-16">
    <div className="surface-card h-40 animate-pulse rounded-[24px] opacity-40" />
  </div>
);

const Home = () => {
  const [loadSections, setLoadSections] = useState(false);

  useEffect(() => {
    const handle = window.setTimeout(() => setLoadSections(true), 80);
    return () => window.clearTimeout(handle);
  }, []);

  return (
    <div className="relative overflow-x-clip pb-20 text-white selection:bg-apple-blue selection:text-white">
      <WorldBackdrop />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.018),transparent_16%,transparent_86%,rgba(255,255,255,0.016))]" />
      <Hero />
      {loadSections ? (
        <>
          <Suspense fallback={<SectionFallback />}>
            <EngineeringOS />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Projects />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <Skills />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <AboutTimeline />
          </Suspense>
          <Suspense fallback={<SectionFallback />}>
            <ContactSection />
          </Suspense>
        </>
      ) : (
        <SectionFallback />
      )}
    </div>
  );
};

export default Home;
