import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode, ElementType, CSSProperties } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  style?: CSSProperties;
  as?: ElementType;
}

const EASE: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const FadeIn = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  style,
  as = "div",
}: FadeInProps) => {
  const shouldReduceMotion = useReducedMotion();
  const MotionComponent = motion.create(as);

  return (
    <MotionComponent
      className={className}
      style={style}
      initial={shouldReduceMotion ? false : { opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "50px", amount: 0 }}
      transition={{ delay: shouldReduceMotion ? 0 : delay, duration: shouldReduceMotion ? 0 : duration, ease: EASE }}
    >
      {children}
    </MotionComponent>
  );
};

export default FadeIn;
