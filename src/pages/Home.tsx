import { lazy } from "react";
import Hero from "../components/sections/Hero";
import WorldBackdrop from "../components/WorldBackdrop";
import DeferredSection from "../components/DeferredSection";

const EngineeringOS = lazy(() => import("../components/sections/EngineeringOS"));
const Projects = lazy(() => import("../components/sections/Projects"));
const Skills = lazy(() => import("../components/sections/Skills"));
const BuildJournal = lazy(() => import("../components/sections/BuildJournal"));
const AboutTimeline = lazy(() => import("../components/sections/AboutTimeline"));
const ContactSection = lazy(() => import("../components/sections/ContactSection"));

const Home = () => {
  return (
    <div className="experience-root relative overflow-x-clip pb-16 text-white selection:bg-[#d7b56d]/35 selection:text-white">
      <WorldBackdrop />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.018),transparent_14%,transparent_88%,rgba(255,255,255,0.018))]" />
      <Hero />
      <DeferredSection anchorId="nodes" minHeightClass="min-h-[900px] md:min-h-[1240px]">
        <Projects />
      </DeferredSection>
      <DeferredSection anchorId="architecture" minHeightClass="min-h-[720px] md:min-h-[940px]">
        <EngineeringOS />
      </DeferredSection>
      <DeferredSection anchorId="capability" minHeightClass="min-h-[760px] md:min-h-[940px]">
        <Skills />
      </DeferredSection>
      <DeferredSection anchorId="journal" minHeightClass="min-h-[720px] md:min-h-[820px]">
        <BuildJournal />
      </DeferredSection>
      <DeferredSection anchorId="timeline" minHeightClass="min-h-[760px] md:min-h-[900px]">
        <AboutTimeline />
      </DeferredSection>
      <DeferredSection anchorId="contact" minHeightClass="min-h-[760px] md:min-h-[820px]">
        <ContactSection />
      </DeferredSection>
    </div>
  );
};

export default Home;
