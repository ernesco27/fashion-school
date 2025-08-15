import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "../ui/button";
import { SheetClose } from "../ui/sheet";

const NavLinks = ({ className }: { className?: string }) => {
  const pathname = usePathname();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/programs", label: "Programs" },
    { path: "/fees", label: "Fees" },
    { path: "/about", label: "About" },
    { path: "/gallery", label: "Gallery" },
    { path: "/contact", label: "Contact" },
  ];

  return (
    <>
      {navItems.map((item) => {
        const isActive =
          (pathname.includes(item.path) && item.path.length > 1) ||
          pathname === item.path;

        return (
          <div key={item.label} className={className}>
            <Link
              href={item.path}
              key={item.label}
              className={cn(
                isActive
                  ? "text-primary-500"
                  : "text-black hover:text-primary-500 ",
                "font-medium transition-colors relative cursor-pointer",
              )}
            >
              {item.label}
              {isActive && (
                <span className="sm: hidden absolute -bottom-1 left-0 w-full h-0.5 bg-primary-500"></span>
              )}
            </Link>
          </div>
        );
      })}
    </>
  );
};

export default NavLinks;
