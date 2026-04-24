"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";

export function CountUp({ end = 17, duration = 1.2 }) {
  const count = useMotionValue(0);

  const rounded = useTransform(count, (latest) => Math.floor(latest));

  useEffect(() => {
    const controls = animate(count, end, {
      duration,
      ease: [0.22, 1, 0.36, 1],
    });

    return controls.stop;
  }, [count, end, duration]);

  return <motion.span>{rounded}</motion.span>;
}