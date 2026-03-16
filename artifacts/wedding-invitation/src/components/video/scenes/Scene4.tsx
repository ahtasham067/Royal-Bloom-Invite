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
        className="relative w-[75vw] max-w-[600px] rounded-t-[200px] shadow-2xl p-12 text-center overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, #FDF6E8 60%, #FAF0E6 100%)',
          boxShadow: '0 20px 80px rgba(107,15,26,0.4), 0 0 40px rgba(201,168,76,0.1)',
        }}
      >
        {/* Maroon arch border */}
        <div className="absolute inset-4 rounded-t-[180px]" style={{ border: '1.5px solid rgba(107,15,26,0.2)' }} />
        <div className="absolute inset-6 rounded-t-[170px]" style={{ border: '1px solid rgba(201,168,76,0.4)' }} />
        <div className="absolute inset-0 texture-overlay opacity-30" />

        {/* Maroon top accent */}
        <div className="absolute top-0 left-0 right-0 h-1.5 rounded-t-[200px]"
          style={{ background: 'linear-gradient(to right, #6B0F1A, #8B1A2E, #6B0F1A)' }}
        />

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="font-display text-5xl md:text-6xl mt-10 mb-2 relative"
          style={{ color: '#6B0F1A' }}
        >
          NIKAH
        </motion.h2>

        <Divider className="w-32 mx-auto text-gold-primary mb-8 opacity-0 animate-[fadeIn_1s_ease-out_1.2s_forwards]" />

        <div className="space-y-6 font-body text-lg relative">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
            <p className="font-bold tracking-widest" style={{ color: '#6B0F1A' }}>SATURDAY, 20TH APRIL 2026</p>
            <p className="text-sm mt-1" style={{ color: '#8B1A2E' }}>11:00 AM — After Fajr Prayer</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}>
            <p className="font-bold tracking-widest mt-6" style={{ color: '#6B0F1A' }}>VENUE</p>
            <p className="text-sm mt-1" style={{ color: '#8B1A2E' }}>Al-Noor Mosque, Gulberg III, Lahore</p>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.1 }}>
            <p className="text-xs tracking-[0.2em] uppercase mt-8" style={{ color: '#8B6914' }}>Hosted by</p>
            <p className="font-display text-2xl italic mt-1" style={{ color: '#6B0F1A' }}>Al-Haj Mian Tariq Khan</p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
