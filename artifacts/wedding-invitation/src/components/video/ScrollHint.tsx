import type { RefObject } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface ScrollHintProps {
  scrollRef: RefObject<HTMLElement | null>;
}

export function ScrollHint({ scrollRef }: ScrollHintProps) {
  const { scrollY } = useScroll({ container: scrollRef });
  const opacity = useTransform(scrollY, [0, 80], [1, 0]);
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      style={{ opacity }}
      className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center gap-2"
      aria-hidden="true"
    >
      <span className="font-body text-[10px] md:text-xs tracking-[0.3em] uppercase text-ivory/60">
        Scroll
      </span>
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ filter: 'drop-shadow(0 0 10px rgba(212,175,106,0.45))' }}
      >
        <ChevronDown
          className="text-gold-primary"
          size={26}
          strokeWidth={1.5}
        />
      </motion.div>
    </motion.div>
  );
}
