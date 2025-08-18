"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import CTACard from "../custom/CTACard";
import Reveal from "../custom/Reveal";

const CTAInfo = [
  {
    title: "Schedule a Visit",
    detail: "Tour our state-of-the-art facilities and meet our faculty",
    btn: "Book Tour",
    type: "tour",
  },
  {
    title: "Download Brochure",
    detail: "Get detailed information about our programs and admissions",
    btn: "Download",
    type: "brochure",
  },
  {
    title: "Talk to Admissions",
    detail: "Speak with our admissions team about your career goals",
    btn: "Contact Us",
    type: "student",
  },
];

const CTASection = () => {
  return (
    <section className="py-24 dark-gradient text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10"></div>

      <div className="container-max section-padding relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Ready to Start Your{" "}
            <span className="text-primary-500">Fashion Journey?</span>
          </h2>
          <p className="text-md lg:text-lg text-white/90 max-w-2xl mx-auto mb-8">
            Join thousands of successful graduates who&apos;ve launched their
            careers with us. Your creative future starts here.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {CTAInfo.map((info, index) => (
            <Reveal key={index} delay={index * 0.2}>
              <CTACard
                title={info.title}
                detail={info.detail}
                btn={info.btn}
                type={info.type}
              />
            </Reveal>
          ))}
        </div>

        <div className="text-center space-y-4">
          <Button
            size="lg"
            className="btn-luxury text-lg px-12 py-4 group cursor-pointer"
          >
            Apply Now for October 2025
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <p className="text-white/70 text-sm">
            Early application deadline: July 15, 2025
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
