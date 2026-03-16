import { motion } from 'framer-motion';
import { Divider } from '../Ornaments';

export function Scene3() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
    >
      {/* Gold chandelier bloom from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[55vh] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.2)_0%,transparent_70%)] pointer-events-none" />
      {/* Maroon ambient from below */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[40vh] bg-[radial-gradient(ellipse_at_bottom,rgba(107,15,26,0.35)_0%,transparent_70%)] pointer-events-none" />

      {/* AYESHA — wipe from left */}
      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1
          className="font-display text-7xl md:text-9xl font-light tracking-widest text-center"
          style={{
            backgroundImage: 'linear-gradient(to bottom, #FDF6E8, #C9A84C)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          AYESHA
        </h1>
      </motion.div>

      {/* Gold ampersand */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1, type: 'spring', stiffness: 300, damping: 20 }}
        className="my-4 text-4xl md:text-6xl font-display"
        style={{ color: '#C9A84C' }}
      >
        &
      </motion.div>

      {/* ZUBAIR — wipe from right */}
      <motion.div
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1
          className="font-display text-7xl md:text-9xl font-light tracking-widest text-center"
          style={{
            backgroundImage: 'linear-gradient(to bottom, #FDF6E8, #C9A84C)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          ZUBAIR
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 3 }}
        className="mt-12 text-center"
      >
        <Divider className="w-64 mx-auto text-gold-primary mb-6" />
        <p className="font-body text-champagne/80 tracking-[0.3em] uppercase text-sm md:text-lg font-light">
          Request the honour of your presence
        </p>
      </motion.div>
    </motion.div>
  );
}
