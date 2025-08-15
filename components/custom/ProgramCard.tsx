"use client";

import React from "react";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";

import type { LucideIcon } from "lucide-react";
import Reveal from "./Reveal";

interface ProgramProps {
  program: {
    icon: LucideIcon;
    title: string;
    duration: string;
    description: string;
    highlights: string[];
  };
}

const ProgramCard = ({ program }: ProgramProps) => {
  return (
    <Reveal>
      <Card key={program.title} className="card-luxury ">
        <CardContent className="p-4 lg:p-8">
          <div className="flex items-start space-x-4 mb-6">
            <div className="p-2 lg:p-3 bg-primary-500/10 rounded-lg">
              <program.icon className="h-3 w-3 lg:h-6 lg:w-6 text-primary-500" />
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-display text-md lg:text-xl font-semibold">
                  {program.title}
                </h3>
                <span className="text-xs lg:text-sm text-primary-500 font-medium">
                  {program.duration}
                </span>
              </div>
              <p className="text-xs lg:text-[16px]  text-muted-foreground mb-4">
                {program.description}
              </p>
            </div>
          </div>

          <div className="space-y-2 mb-6">
            {program.highlights &&
              program.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-center text-xs lg:text-sm"
                >
                  <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mr-3"></div>
                  <span>{highlight}</span>
                </div>
              ))}
          </div>

          <Button
            variant="outline"
            className="w-full btn-luxury cursor-pointer text-xs lg:text-sm"
          >
            Learn More
          </Button>
        </CardContent>
      </Card>
    </Reveal>
  );
};

export default ProgramCard;
