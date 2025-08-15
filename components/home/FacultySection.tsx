"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Star, Award, Users } from "lucide-react";
import facultyImage from "@/assets/faculty-teaching.jpg";
import AwardCard from "../custom/AwardCard";
import Image from "next/image";
import Reveal from "../custom/Reveal";

const facultyAchievement = [
  {
    achievement: "15+",
    description: "Award-Winning Faculty",
    type: "faculty",
  },
  {
    achievement: "100+",
    description: "Industry Awards",
    type: "industry",
  },
  {
    achievement: "8:1",
    description: "Student-Faculty Ratio",
    type: "student",
  },
];

const FacultySection = () => {
  return (
    <Reveal>
      <section className="py-16 background-light850_dark100">
        <div className="container-max section-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
                  Learn from{" "}
                  <span className="primary-text-gradient">
                    Industry Leaders
                  </span>
                </h2>
                <p className="text-md lg:text-lg text-muted-foreground leading-relaxed">
                  Our faculty consists of renowned designers, industry
                  professionals, and creative visionaries who bring real-world
                  experience into the classroom.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {facultyAchievement.map((fa, index) => (
                  <AwardCard
                    key={index}
                    achievement={fa.achievement}
                    description={fa.description}
                    type={fa.type}
                  />
                ))}
              </div>

              <div className="space-y-4 px-2">
                <h3 className="font-display text-lg lg:text-xl font-semibold">
                  What Sets Our Faculty Apart
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-sm lg:text-lg text-muted-foreground">
                      Active industry professionals with current market insights
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-muted-foreground">
                      Personalized mentorship and career guidance
                    </span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                    <span className="text-muted-foreground">
                      Global network of fashion industry connections
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden rounded-lg shadow-luxury w-full h-[600px]">
                <Image
                  src="/images/demo-2.jpg"
                  alt="Faculty member teaching students"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                {/* Quote Overlay */}
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <blockquote className="text-lg font-medium mb-3">
                    "Fashion is not just about clothes—it's about expressing
                    identity, culture, and pushing creative boundaries."
                  </blockquote>
                  <cite className="text-primary-500 font-semibold">
                    — Madam, Head of Design
                  </cite>
                </div>
              </div>

              {/* Floating Achievement Card */}
              <Card className="absolute -top-8 lg:-right-8 card-luxury p-2 lg:p-6 w-28 lg:w-48">
                <CardContent className="p-0 text-center">
                  <div className="text-xl lg:text-2xl font-bold text-primary-500 mb-1">
                    25+
                  </div>
                  <div className="text-xs lg:text-sm text-muted-foreground">
                    Years Combined Experience
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
};

export default FacultySection;
