import { motion } from 'framer-motion';
import { Divider } from '../Ornaments';

export function Scene4() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8 }}
      className="absolute inset-0 flex items-center justify-center z-20"
    >
      <motion.div
        initial={{ clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)', y: 50 }}
        animate={{ clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0% 100%)', y: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[75vw] max-w-[600px] bg-ivory rounded-t-[200px] shadow-2xl p-12 text-center overflow-hidden"
      >
        <div className="absolute inset-0 border-2 border-gold-primary/30 m-4 rounded-t-[200px]" />
        <div className="absolute inset-0 texture-overlay opacity-30" />

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-display text-gold-dark text-5xl md:text-6xl mt-10 mb-2 relative"
        >
          NIKAH
        </motion.h2>
        
        <Divider className="w-32 mx-auto text-gold-primary mb-8 opacity-0 animate-[fadeIn_1s_ease-out_1.2s_forwards]" />

        <div className="space-y-6 font-body text-bg-dark text-lg relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <p className="font-bold tracking-widest">SATURDAY, 20TH APRIL 2026</p>
            <p className="text-sm mt-1 text-gold-dark">11:00 AM — After Fajr Prayer</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
            <p className="font-bold tracking-widest mt-6">VENUE</p>
            <p className="text-sm mt-1">Al-Noor Mosque, Gulberg III, Lahore</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}>
            <p className="text-xs tracking-[0.2em] text-gold-dark mt-8 uppercase">Hosted by</p>
            <p className="font-display text-2xl italic mt-1">Al-Haj Mian Tariq Khan</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}