import { cn } from "@/lib/utils";
import React, { ReactNode, useRef } from "react";
import { motion, useInView } from "motion/react";

const Reveal = ({
  children,
  width,
  delay = 0,
  once = true,
}: {
  children: ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
  once?: boolean;
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: once, margin: "0px 0px -10% 0px" });

  return (
    <div ref={ref} className={cn("relative ", width)}>
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 75 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        transition={{
          type: "spring",
          stiffness: 120,
          damping: 25,
          mass: 0.8,
          delay: delay,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default Reveal;
