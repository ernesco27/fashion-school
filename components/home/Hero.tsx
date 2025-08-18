"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Reveal from "../custom/Reveal";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "../../app/(frontend)/(pages)/(home)/style.css";
import Image from "next/image";

const Hero = () => {
  const banners = [
    {
      imageUrl: "/images/hero.jpg",
      titleOne: "Shape Your",
      titleTwo: "Creative Future",
      detail:
        "Join the premier fashion design school where creativity meets industry expertise. Our world-class faculty and cutting edge curriculum will transform your passion into profession",
      btn: "Explore Our Programs",
    },
    {
      imageUrl: "/images/hero-2.jpg",
      titleOne: "Shape Your",
      titleTwo: "Creative Future",
      detail:
        "Join the premier fashion design school where creativity meets industry expertise. Our world-class faculty and cutting edge curriculum will transform your passion into profession",
      btn: "Explore Our Programs",
    },
  ];

  return (
    <section className="relative  ">
      <div className="relative lg:min-h-screen flex items-center overflow-hidden ">
        <Swiper
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          loop
          navigation
          modules={[Autoplay, Navigation]}
          className="w-full h-full"
        >
          {banners.map((banner, index) => (
            <SwiperSlide
              key={index}
              className="relative w-full h-screen"
              // style={{
              //   backgroundImage: `url(${banner.imageUrl})`,
              //   height: "100%",
              //   backgroundSize: "cover",
              //   backgroundPosition: "center",
              //   backgroundColor: "black",
              // }}
            >
              <Image
                src={banner.imageUrl}
                alt={banner.titleOne}
                fill
                priority={index === 0} // only first image loads eagerly
                className="object-cover"
                sizes="100vw"
              />
              <div className="relative z-10  py-32 flex-center px-6 ">
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent "></div>
                <div className="max-w-2xl">
                  <Reveal once={false}>
                    <h1 className="font-display text-3xl lg:text-5xl md:text-7xl font-bold text-white mb-6">
                      {banner.titleOne}
                      <span className="block primary-text-gradient">
                        {banner.titleTwo}
                      </span>
                    </h1>
                  </Reveal>
                  <Reveal delay={0.2} once={false}>
                    <p className=" text-md lg:text-xl text-white/90 mb-8 leading-relaxed">
                      {banner.detail}
                    </p>
                  </Reveal>

                  <Reveal delay={0.4} once={false}>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button className="btn-luxury group h-[40px] lg:h-[50px] text-md lg:text-lg cursor-pointer ">
                        {banner.btn}
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                    </div>
                  </Reveal>

                  <Reveal delay={0.6} once={false}>
                    <div className="grid grid-cols-3 gap-8 mt-16">
                      <div>
                        <div className="text-lg lg:text-3xl font-bold text-primary-500">
                          95%
                        </div>
                        <div className="text-white/80 text-sm lg:text-lg">
                          Graduate Employment
                        </div>
                      </div>
                      <div>
                        <div className="text-lg lg:text-3xl font-bold text-primary-500">
                          50+
                        </div>
                        <div className="text-white/80 text-sm lg:text-lg">
                          Industry Partners
                        </div>
                      </div>
                      <div>
                        <div className="text-lg lg:text-3xl font-bold text-primary-500">
                          25
                        </div>
                        <div className="text-white/80 text-sm lg:text-lg">
                          Years Excellence
                        </div>
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Scroll animation */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-50">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
