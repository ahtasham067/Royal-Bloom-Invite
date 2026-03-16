import { motion } from 'framer-motion';
import { Medallion, CornerFlourish } from '../Ornaments';

export function Scene2() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex items-center justify-center z-20"
    >
      <motion.div
        initial={{ rotateX: 30, scale: 0.8, opacity: 0, y: 50 }}
        animate={{ rotateX: 0, scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        style={{ transformPerspective: 1200 }}
        className="relative w-[85vw] max-w-[800px] h-[75vh] max-h-[600px] bg-card-bg rounded-sm shadow-[0_0_80px_rgba(201,168,76,0.3)] overflow-hidden flex flex-col items-center justify-center text-bg-dark"
      >
        <div className="absolute inset-0 texture-overlay" />
        <div className="absolute inset-3 border border-gold-dark/40" />
        <div className="absolute inset-4 border border-gold-primary/30" />
        
        <CornerFlourish className="absolute top-6 left-6 w-12 h-12 text-gold-dark" />
        <CornerFlourish className="absolute top-6 right-6 w-12 h-12 text-gold-dark rotate-90" />
        <CornerFlourish className="absolute bottom-6 right-6 w-12 h-12 text-gold-dark rotate-180" />
        <CornerFlourish className="absolute bottom-6 left-6 w-12 h-12 text-gold-dark -rotate-90" />

        <Medallion className="w-16 h-16 text-gold-primary mb-8 opacity-80" />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="font-body text-sm md:text-base tracking-[0.4em] text-gold-dark mb-6 text-center"
        >
          TOGETHER WITH THEIR FAMILIES
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 3 }}
          className="font-display italic text-3xl md:text-5xl text-bg-dark text-center leading-relaxed"
        >
          The Khan Family <br />
          <span className="text-gold-primary text-2xl md:text-4xl not-italic">&</span> <br />
          The Mirza Family
        </motion.h2>
      </motion.div>
    </motion.div>
  );
}