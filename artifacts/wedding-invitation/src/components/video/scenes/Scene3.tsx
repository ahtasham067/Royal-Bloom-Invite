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
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[50vh] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.25)_0%,transparent_70%)] pointer-events-none" />

      <motion.div
        initial={{ clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-7xl md:text-9xl font-light text-transparent bg-clip-text bg-gradient-to-b from-ivory to-gold-primary tracking-widest text-center">
          AYESHA
        </h1>
      </motion.div>

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, delay: 1, type: "spring" }}
        className="my-4 text-gold-highlight text-4xl md:text-6xl font-display"
      >
        &
      </motion.div>

      <motion.div
        initial={{ clipPath: 'inset(0 0 0 100%)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: 1.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="font-display text-7xl md:text-9xl font-light text-transparent bg-clip-text bg-gradient-to-b from-ivory to-gold-primary tracking-widest text-center">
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
        <p className="font-body text-ivory tracking-[0.3em] uppercase text-sm md:text-lg font-light">
          Request the honour of your presence
        </p>
      </motion.div>
    </motion.div>
  );
}