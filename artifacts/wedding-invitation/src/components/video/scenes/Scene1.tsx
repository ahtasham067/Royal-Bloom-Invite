import { motion } from 'framer-motion';

const viewport = { once: true, amount: 0.4 } as const;

export function Scene1() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewport}
      transition={{ duration: 1 }}
      className="relative w-full h-screen snap-start snap-always flex flex-col items-center justify-center z-20 px-6 md:px-16"
    >
      {/* Mughal dome background */}
      <div className="absolute inset-0 ceiling-bg" />

      {/* Emerald radial light from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(45,106,79,0.35)_0%,transparent_65%)]" />

      {/* Animated expanding ornamental border */}
      <motion.div
        initial={{ clipPath: 'circle(0% at 50% 50%)' }}
        whileInView={{ clipPath: 'circle(100% at 50% 50%)' }}
        viewport={viewport}
        transition={{ duration: 2.8, delay: 0.3, ease: 'easeInOut' }}
        className="absolute inset-8 md:inset-16 border border-gold-primary/35"
      />

      {/* Bismillah */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={viewport}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl mb-5 md:mb-6 animate-pulse-glow text-center w-full"
        style={{ color: '#D4AF6A' }}
      >
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
      </motion.div>

      {/* Thin emerald divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={viewport}
        transition={{ duration: 1.5, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-32 md:w-48 mb-5 md:mb-6"
        style={{ background: 'linear-gradient(to right, transparent, #D4AF6A, transparent)' }}
      />

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 1.5, delay: 2.2 }}
        className="text-ivory/75 text-sm sm:text-base md:text-xl lg:text-2xl tracking-[0.15em] md:tracking-[0.35em] font-light uppercase text-center font-body max-w-[80vw] md:max-w-none"
      >
        With the blessings of the Almighty
      </motion.p>
    </motion.section>
  );
}
