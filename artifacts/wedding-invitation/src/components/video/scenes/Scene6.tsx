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
        className="relative w-[80vw] max-w-[700px] rounded-[40px] shadow-2xl p-12 text-center"
        style={{
          background: 'linear-gradient(135deg, #FDF6E8 0%, #FBF0E4 60%, #FDF6E8 100%)',
          boxShadow: '0 20px 80px rgba(107,15,26,0.4), 0 0 0 1px rgba(201,168,76,0.25)',
        }}
      >
        {/* Maroon rounded inner border + gold inner */}
        <div className="absolute inset-3 rounded-[32px]" style={{ border: '1.5px solid rgba(107,15,26,0.2)' }} />
        <div className="absolute inset-5 rounded-[28px]" style={{ border: '1px solid rgba(201,168,76,0.35)' }} />
        <div className="absolute inset-0 texture-overlay opacity-20" />

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-5xl md:text-6xl mb-6 mt-4 relative"
          style={{ color: '#6B0F1A' }}
        >
          WALIMA
        </motion.h2>

        <Divider className="w-24 mx-auto text-gold-primary mb-8 relative" />

        <div className="space-y-6 font-body text-lg relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            <p className="font-bold tracking-widest" style={{ color: '#6B0F1A' }}>TUESDAY, 23RD APRIL 2026</p>
            <p className="text-sm mt-1" style={{ color: '#8B1A2E' }}>07:00 PM Onwards</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            <p className="font-bold tracking-widest mt-6" style={{ color: '#6B0F1A' }}>VENUE</p>
            <p className="text-sm mt-1" style={{ color: '#8B1A2E' }}>Pearl Continental Hotel, Lahore</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <p className="text-xs tracking-[0.2em] uppercase mt-8" style={{ color: '#8B6914' }}>Hosted by</p>
            <p className="font-display text-2xl italic mt-1" style={{ color: '#6B0F1A' }}>Brigadier (R) Imtiaz Mirza</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
