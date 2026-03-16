import { motion } from 'framer-motion';
import { Divider, Medallion } from '../Ornaments';

export function Scene5() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 flex items-center justify-center z-20"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[80vw] max-w-[700px] bg-[#F4EBD0] rounded-sm shadow-2xl p-12 text-center border border-gold-dark/50"
      >
        <div className="absolute inset-2 border border-gold-dark/20" />
        <div className="absolute inset-0 texture-overlay opacity-40" />

        <Medallion className="w-12 h-12 mx-auto text-gold-dark mb-4 relative" />

        <motion.h2 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-gold-dark text-5xl md:text-6xl mb-6 relative"
        >
          BARAT
        </motion.h2>

        <div className="space-y-6 font-body text-bg-dark text-lg relative">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}>
            <p className="font-bold tracking-widest text-gold-dark">SUNDAY, 21ST APRIL 2026</p>
            <p className="text-sm mt-1">08:00 PM Onwards</p>
          </motion.div>
          
          <Divider className="w-16 mx-auto text-gold-primary" />

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
            <p className="font-bold tracking-widest text-gold-dark">VENUE</p>
            <p className="text-sm mt-1">Royal Marquee, Gulberg Greens, Lahore</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}