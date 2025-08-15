"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Reveal from "../custom/Reveal";

const fees = [
  {
    program: "Foundation Course",
    duration: "6 Months",
    price: "GHs5,000",
    featured: false,
    benefits: [
      "Basic design principles",
      "Introduction to textiles",
      "Fashion sketching",
      "Portfolio development",
      "Industry guest lectures",
    ],
  },
  {
    program: "Bachelor of Fashion Design",
    duration: "4 Years",
    price: "Ghs8,000",
    priceNote: "per year",
    featured: true,
    benefits: [
      "Comprehensive design curriculum",
      "Pattern making & draping",
      "Digital design software",
      "Industry internships",
      "Final collection showcase",
      "Career placement support",
    ],
  },
  {
    program: "Master of Fashion Business",
    duration: "2 Years",
    price: "GHs10,000",
    priceNote: "per year",
    featured: false,
    benefits: [
      "Strategic brand management",
      "Global market analysis",
      "Sustainability practices",
      "Leadership development",
      "Thesis project",
      "Alumni network access",
    ],
  },
];

const FeesSection = () => {
  return (
    <section className="py-20 background-light850_dark100">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Investment in Your{" "}
            <span className="primary-text-gradient">Future</span>
          </h2>
          <p className="text-md lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing for world-class fashion education with flexible
            payment options available.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-14 lg:gap-8 max-w-6xl mx-auto">
          {fees.map((fee, index) => (
            <Reveal key={fee.program} delay={index * 0.2}>
              <Card
                className={`card-luxury  relative ${
                  fee.featured ? "ring-2 ring-primary-500/20 scale-105" : ""
                }`}
              >
                {fee.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 min-w-[150px]">
                    <div className=" bg-primary-500 text-white px-4 py-2 rounded-full text-sm  font-medium flex items-center space-x-1">
                      <Star className="h-4 w-4" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                )}

                <CardHeader className="text-center pb-4">
                  <CardTitle className="font-display text-lg lg:text-2xl">
                    {fee.program}
                  </CardTitle>
                  <div className="text-sm text-muted-foreground">
                    {fee.duration}
                  </div>
                  <div className="mt-4">
                    <span className="text-2xl lg:text-4xl font-bold text-primary-500">
                      {fee.price}
                    </span>
                    {fee.priceNote && (
                      <span className="text-muted-foreground ml-2">
                        /{fee.priceNote}
                      </span>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <ul className="space-y-3">
                    {fee.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start space-x-3">
                        <Check className="h-5 w-5 text-primary-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-4 space-y-3">
                    <Button
                      variant="outline"
                      className={cn(
                        "w-full cursor-pointer",
                        fee.featured
                          ? "btn-luxury"
                          : "ring-2 ring-primary-500/20",
                      )}
                    >
                      Apply Now
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full text-sm cursor-pointer"
                    >
                      Request Information
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="background-light800_darkgradient backdrop-blur-sm rounded-lg p-8 max-w-4xl mx-auto">
            <h3 className="font-display text-lg lg:text-2xl font-bold mb-4">
              Financial Support Available
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Scholarships</h4>
                <p className="text-muted-foreground">
                  Merit-based and need-based scholarships available for
                  qualifying students.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Payment Plans</h4>
                <p className="text-muted-foreground">
                  Flexible installment options to make education more
                  accessible.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Student Loans</h4>
                <p className="text-muted-foreground">
                  Assistance with federal and private loan applications and
                  guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeesSection;
