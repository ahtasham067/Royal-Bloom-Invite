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
      {/* Maroon light bloom behind card */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,15,26,0.45)_0%,transparent_60%)]" />

      <motion.div
        initial={{ rotateX: 30, scale: 0.8, opacity: 0, y: 50 }}
        animate={{ rotateX: 0, scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        style={{
          transformPerspective: 1200,
          boxShadow: '0 0 80px rgba(107,15,26,0.5), 0 0 40px rgba(201,168,76,0.15)',
        }}
        className="relative w-[85vw] max-w-[800px] h-[75vh] max-h-[600px] bg-card-bg rounded-sm overflow-hidden flex flex-col items-center justify-center"
      >
        <div className="absolute inset-0 texture-overlay" />
        {/* Maroon inner accent + gold borders */}
        <div className="absolute inset-3 border border-maroon-deep/25" />
        <div className="absolute inset-4 border border-gold-primary/45" />
        <div className="absolute inset-5 border border-maroon-deep/15" />

        {/* Corner flourishes in gold */}
        <CornerFlourish className="absolute top-6 left-6 w-12 h-12 text-gold-dark" />
        <CornerFlourish className="absolute top-6 right-6 w-12 h-12 text-gold-dark rotate-90" />
        <CornerFlourish className="absolute bottom-6 right-6 w-12 h-12 text-gold-dark rotate-180" />
        <CornerFlourish className="absolute bottom-6 left-6 w-12 h-12 text-gold-dark -rotate-90" />

        {/* Maroon accent strips top & bottom */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-maroon-deep via-maroon-rich to-maroon-deep" />
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-maroon-deep via-maroon-rich to-maroon-deep" />

        <Medallion className="w-16 h-16 text-gold-primary mb-8 opacity-85" />

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
          className="font-body text-sm md:text-base tracking-[0.4em] mb-6 text-center"
          style={{ color: '#8B1A2E' }}
        >
          TOGETHER WITH THEIR FAMILIES
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, filter: 'blur(10px)' }}
          animate={{ opacity: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.5, delay: 3 }}
          className="font-display italic text-3xl md:text-5xl text-center leading-relaxed"
          style={{ color: '#6B0F1A' }}
        >
          The Khan Family <br />
          <span className="text-gold-primary text-2xl md:text-4xl not-italic">&</span> <br />
          The Mirza Family
        </motion.h2>
      </motion.div>
    </motion.div>
  );
}
