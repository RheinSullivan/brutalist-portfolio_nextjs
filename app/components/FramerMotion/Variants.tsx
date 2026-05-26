import { useEffect, useState } from "react";
import { Variants } from "framer-motion";

interface FadeInProps {
  direction: "up" | "down" | "left" | "right";
  delay: number;
}

export const useFadeIn = (
  direction: FadeInProps["direction"],
  delay: FadeInProps["delay"],
): Variants => {
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    setHasAnimated(true);
  }, []);

  return {
    hidden: hasAnimated
      ? {}
      : {
          y: direction === "up" ? 80 : direction === "down" ? -80 : 0,
          opacity: 0,
          x: direction === "left" ? 80 : direction === "right" ? -80 : 0,
        },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "tween",
        duration: 1.2,
        delay: delay,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };
};
