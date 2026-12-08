import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

interface WordProps {
  word: string;
  index: number;
  total: number;
  progress: import("framer-motion").MotionValue<number>;
}

const Word = ({ word, index, total, progress }: WordProps) => {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.span className="inline-block whitespace-nowrap" style={{ opacity: shouldReduceMotion ? 1 : opacity }}>
      {word}
    </motion.span>
  );
};

const AnimatedText = ({ text, className = "", style }: AnimatedTextProps) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.2"],
  });
  const words = text.trim().split(/\s+/);

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`}>
          <Word word={word} index={index} total={words.length} progress={scrollYProgress} />
          {index < words.length - 1 ? " " : null}
        </span>
      ))}
    </p>
  );
};

export default AnimatedText;
