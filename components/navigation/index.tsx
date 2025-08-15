"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import NavLinks from "./NavLinks";
import Reveal from "../custom/Reveal";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
      <div className="container-max section-padding">
        <div className="flex items-center justify-between h-16">
          <Link
            href="/"
            className="font-display text-lg lg:text-2xl font-bold text-primary hover:text-primary-500 transition-colors"
          >
            Papabi Couture Institute
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks className="hidden md:flex items-center space-x-8" />
            <Button className="btn-luxury cursor-pointer">Apply Now</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <Reveal>
            <div className="md:hidden py-4 border-t border-border animate-fade-in">
              <div className="flex flex-col space-y-4">
                <NavLinks className="flex flex-col space-y-4" />
                <Button className="btn-luxury w-fit">Apply Now</Button>
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
