"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ExternalLink, Heart, Eye } from "lucide-react";
// import studentRunway from "@/assets/student-runway.jpg";
// import fashionClassroom from "@/assets/fashion-classroom.jpg";
import Image from "next/image";
import Reveal from "../custom/Reveal";

const galleryItems = [
  {
    image: "/images/demo.jpg",
    title: "Spring Collection 2024",
    student: "Maria Santos",
    program: "Fashion Design",
  },
  {
    image: "/images/demo-2.jpg",
    title: "Sustainable Fashion Line",
    student: "Alex Chen",
    program: "Fashion Design",
  },
  {
    image: "/images/demo.jpg",
    title: "Avant-Garde Evening Wear",
    student: "Sophie Laurent",
    program: "Fashion Design",
  },
  {
    image: "/images/demo-2.jpg",
    title: "Minimalist Capsule Collection",
    student: "Jordan Kim",
    program: "Fashion Design",
  },
];

const StudentGallery = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container-max section-padding">
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Student <span className="primary-text-gradient">Showcase</span>
          </h2>
          <p className="text-md lg:text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the exceptional work of our talented students who are
            already making waves in the fashion industry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {galleryItems.map((item, index) => (
            <Reveal key={index} delay={index * 0.1}>
              <Card className="card-luxury overflow-hidden group p-0">
                <div className="relative overflow-hidden w-full h-[265px]  ">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300">
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="bg-white/90 text-primary hover:bg-white"
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4">
                  <h3 className="font-semibold mb-1 text-md">{item.title}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    by {item.student}
                  </p>
                  <p className="text-sm text-primary-500 font-medium mb-3">
                    {item.program}
                  </p>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="text-center">
          <Button className="btn-luxury">View Full Gallery</Button>
        </div>
      </div>
    </section>
  );
};

export default StudentGallery;
