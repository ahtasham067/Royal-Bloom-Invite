import { motion } from 'framer-motion';
import { Divider } from '../Ornaments';

export function Scene6() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="absolute inset-0 flex items-center justify-center z-20"
    >
      <motion.div
        className="relative w-[80vw] max-w-[700px] bg-[#FFF5F2] rounded-[40px] shadow-2xl p-12 text-center"
      >
        <div className="absolute inset-3 border-2 border-blush-rose/40 rounded-[32px]" />
        <div className="absolute inset-0 texture-overlay opacity-20" />

        <motion.h2 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-gold-primary text-5xl md:text-6xl mb-6 mt-4 relative"
        >
          WALIMA
        </motion.h2>

        <Divider className="w-24 mx-auto text-blush-rose mb-8 relative" />

        <div className="space-y-6 font-body text-bg-dark text-lg relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <p className="font-bold tracking-widest text-gold-dark">TUESDAY, 23RD APRIL 2026</p>
            <p className="text-sm mt-1 text-gold-primary">07:00 PM Onwards</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            <p className="font-bold tracking-widest text-gold-dark mt-6">VENUE</p>
            <p className="text-sm mt-1">Pearl Continental Hotel, Lahore</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <p className="text-xs tracking-[0.2em] text-blush-rose mt-8 uppercase">Hosted by</p>
            <p className="font-display text-2xl italic mt-1 text-gold-dark">Brigadier (R) Imtiaz Mirza</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}