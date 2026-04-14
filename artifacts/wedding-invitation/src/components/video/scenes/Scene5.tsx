import { motion } from "framer-motion";
import { Divider } from "../Ornaments";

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
        className="relative w-[80vw] max-w-[700px] rounded-[40px] shadow-2xl p-12 text-center"
        style={{
          background:
            "linear-gradient(135deg, #F5F0E8 0%, #EAF0EC 60%, #F5F0E8 100%)",
          boxShadow:
            "0 20px 80px rgba(26,71,49,0.35), 0 0 0 1px rgba(212,175,106,0.25)",
        }}
      >
        <div
          className="absolute inset-3 rounded-[32px]"
          style={{ border: "1.5px solid rgba(26,71,49,0.2)" }}
        />
        <div
          className="absolute inset-5 rounded-[28px]"
          style={{ border: "1px solid rgba(212,175,106,0.3)" }}
        />
        <div className="absolute inset-0 texture-overlay opacity-20" />

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-5xl md:text-6xl mb-6 mt-4 relative"
          style={{ color: "#1A4731" }}
        >
          BARAT
        </motion.h2>

        <Divider className="w-24 mx-auto text-gold-primary mb-8 relative" />

        <div className="space-y-6 font-body text-lg relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <p
              className="font-bold tracking-widest"
              style={{ color: "#1A4731" }}
            >
              SUNDAY, 10TH May 2026
            </p>
            <p className="text-sm mt-1" style={{ color: "#2D6A4F" }}>
              02:00 PM 06:00 PM
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
          >
            <p
              className="font-bold tracking-widest mt-6"
              style={{ color: "#1A4731" }}
            >
              VENUE
            </p>
            <p className="text-sm mt-1" style={{ color: "#2D6A4F" }}>
              Canal View Club, Gulshan-E-Noor, Sahiwal
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
