import { motion } from 'framer-motion';

export function Scene1() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
    >
      {/* Mughal dome background */}
      <div className="absolute inset-0 ceiling-bg" />

      {/* Maroon radial bloom from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,15,26,0.45)_0%,transparent_65%)]" />

      {/* Gold chandelier light from top */}
      <div className="absolute top-0 left-0 right-0 h-[40vh] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.15)_0%,transparent_70%)]" />

      {/* Animated expanding ornamental border */}
      <motion.div
        initial={{ clipPath: 'circle(0% at 50% 50%)' }}
        animate={{ clipPath: 'circle(100% at 50% 50%)' }}
        transition={{ duration: 2.8, delay: 0.3, ease: 'easeInOut' }}
        className="absolute inset-16 border border-gold-primary/35"
      />

      {/* Bismillah */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, filter: 'blur(12px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 2, ease: 'easeOut' }}
        className="font-display text-5xl md:text-7xl mb-6 animate-pulse-glow text-center"
        style={{ color: '#C9A84C' }}
      >
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
      </motion.div>

      {/* Gold divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 1.5, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className="h-px w-48 mb-6"
        style={{ background: 'linear-gradient(to right, transparent, #C9A84C, transparent)' }}
      />

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 2.2 }}
        className="text-champagne/75 text-lg md:text-2xl tracking-[0.35em] font-light uppercase text-center font-body"
      >
        With the blessings of the Almighty
      </motion.p>
    </motion.div>
  );
}
