import { motion } from 'framer-motion';
import { Medallion, Divider } from '../Ornaments';

export function Scene7() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(20px)' }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 flex items-center justify-center z-20"
    >
      {/* Watermark names */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <h1 className="font-display text-[15vw] leading-none whitespace-nowrap font-bold text-center text-gold-primary">
          AYESHA & ZUBAIR
        </h1>
      </div>

      {/* Maroon ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(107,15,26,0.45)_0%,transparent_65%)] pointer-events-none" />

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[90vw] max-w-[800px] py-16 px-8 text-center"
      >
        <Medallion className="w-16 h-16 mx-auto text-gold-primary mb-8 animate-pulse-glow" />

        <h2 className="font-body tracking-[0.3em] text-xl md:text-2xl text-champagne/90 font-light mb-8 uppercase">
          We await your gracious presence
        </h2>

        <Divider className="w-full max-w-md mx-auto text-gold-primary mb-10" />

        <div className="space-y-4 font-body text-champagne/85 font-light tracking-wider">
          <p>RSVP by 15th April 2026</p>
          <p className="text-xl text-gold-highlight">+92 300 1234567</p>
          <p className="text-sm italic opacity-75 pt-4">For inquiries, kindly contact the family</p>
        </div>

        {/* Maroon-gold gradient rule */}
        <div
          className="mt-16 w-full h-px"
          style={{ background: 'linear-gradient(to right, transparent, #8B1A2E, #C9A84C, #8B1A2E, transparent)' }}
        />

        <p className="mt-6 text-xs tracking-widest uppercase" style={{ color: 'rgba(201,168,76,0.55)' }}>
          Kindly present this invitation at the venue
        </p>
      </motion.div>
    </motion.div>
  );
}
