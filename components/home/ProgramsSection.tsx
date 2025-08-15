"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Palette, Shirt, Scissors, TrendingUp } from "lucide-react";
import ProgramCard from "../custom/ProgramCard";

const programs = [
  {
    icon: Palette,
    title: "Fashion Design",
    duration: "4 Years",
    description:
      "Master the art of fashion design from concept to creation. Learn sketching, draping, patternmaking, and digital design.",
    highlights: [
      "Creative Design Process",
      "Technical Skills",
      "Industry Portfolio",
    ],
  },
  {
    icon: Shirt,
    title: "Fashion Styling",
    duration: "2 Years",
    description:
      "Develop your eye for style and learn to create compelling visual narratives through fashion.",
    highlights: ["Editorial Styling", "Personal Shopping", "Brand Consulting"],
  },
  {
    icon: Scissors,
    title: "Pattern Making",
    duration: "1 Year",
    description:
      "Perfect the technical foundation of fashion through advanced pattern making and garment construction.",
    highlights: [
      "Technical Precision",
      "Fit Optimization",
      "Production Methods",
    ],
  },
  {
    icon: TrendingUp,
    title: "Fashion Business",
    duration: "3 Years",
    description:
      "Combine creativity with business acumen to lead in the fashion industry.",
    highlights: ["Brand Management", "Retail Strategy", "Global Markets"],
  },
];

const ProgramsSection = () => {
  return (
    <section className="py-24 bg-gradient-subtle">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Our <span className="primary-text-gradient">Programs</span>
          </h2>
          <p className="text-md lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive programs designed to nurture your creativity and
            prepare you for a successful career in fashion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {programs.map((program, index) => (
            <ProgramCard key={index} program={program} />
          ))}
        </div>

        <div className="text-center">
          <Button className="btn-luxury text-sm lg:text-lg">
            View All Programs
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
