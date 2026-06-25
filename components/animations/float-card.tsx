"use client";

import { motion, type MotionProps } from "framer-motion";
import type { PropsWithChildren } from "react";

type FloatCardProps = PropsWithChildren<{
  className?: string;
  delay?: number;
  rotate?: number;
}> &
  Omit<MotionProps, "initial" | "animate" | "whileHover" | "transition">;

export function FloatCard({
  children,
  className,
  delay = 0,
  rotate = 0,
  ...props
}: FloatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, rotate }}
      animate={{ opacity: 1, y: 0, rotate }}
      whileHover={{ y: -6, rotate: 0 }}
      transition={{ duration: 0.55, delay, ease: "easeOut" }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
