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
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="text-gold-primary text-5xl md:text-7xl font-display mb-8 animate-pulse-glow"
      >
        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
      </motion.div>

      <motion.div
        initial={{ clipPath: 'circle(0% at 50% 50%)' }}
        animate={{ clipPath: 'circle(100% at 50% 50%)' }}
        transition={{ duration: 2.5, delay: 0.5, ease: "easeInOut" }}
        className="absolute inset-20 border-2 border-gold-dark/40 rounded-3xl"
      />

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 2 }}
        className="text-ivory/80 text-xl md:text-2xl tracking-[0.3em] font-light uppercase text-center"
      >
        With the blessings of the Almighty
      </motion.p>
    </motion.div>
  );
}