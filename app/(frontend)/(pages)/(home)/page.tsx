import CTASection from "@/components/home/CTASection";
import FacultySection from "@/components/home/FacultySection";
import FeesSection from "@/components/home/FeesSection";
import Hero from "@/components/home/Hero";
import ProgramsSection from "@/components/home/ProgramsSection";
import StudentGallery from "@/components/home/StudentGallery";
import React from "react";

const Home = () => {
  return (
    <>
      {/* <Hero /> */}
      <ProgramsSection />
      <FacultySection />
      <StudentGallery />
      <FeesSection />
      <CTASection />
    </>
  );
};

export default Home;
