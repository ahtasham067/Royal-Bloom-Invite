import { motion } from "framer-motion";
import { Divider, Medallion } from "../Ornaments";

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
        className="relative w-[80vw] max-w-[700px] rounded-sm shadow-2xl p-12 text-center"
        style={{
          background: "linear-gradient(150deg, #F5F0E8 0%, #EDF2EE 100%)",
          boxShadow:
            "0 20px 80px rgba(26,71,49,0.4), inset 0 0 0 1px rgba(212,175,106,0.3)",
        }}
      >
        <div
          className="absolute inset-2"
          style={{ border: "1px solid rgba(26,71,49,0.2)" }}
        />
        <div className="absolute inset-0 texture-overlay opacity-40" />

        {/* Emerald side accent bars */}
        <div
          className="absolute left-0 top-0 bottom-0 w-1 rounded-l-sm"
          style={{
            background: "linear-gradient(to bottom, #1A4731, #2D6A4F, #1A4731)",
          }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-1 rounded-r-sm"
          style={{
            background: "linear-gradient(to bottom, #1A4731, #2D6A4F, #1A4731)",
          }}
        />

        <Medallion
          className="w-12 h-12 mx-auto mb-4 relative"
          style={{ color: "#9B7F3C" }}
        />

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-5xl md:text-6xl mb-6 relative"
          style={{ color: "#1A4731" }}
        >
          BARAT
        </motion.h2>

        <div className="space-y-6 font-body text-lg relative">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <p
              className="font-bold tracking-widest"
              style={{ color: "#1A4731" }}
            >
              SUNDAY, 10TH May 2026
            </p>
            <p className="text-sm mt-1" style={{ color: "#2D6A4F" }}>
              04:00 PM To 07:00 PM
            </p>
          </motion.div>

          <Divider className="w-16 mx-auto text-gold-primary" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
          >
            <p
              className="font-bold tracking-widest"
              style={{ color: "#1A4731" }}
            >
              VENUE
            </p>
            <p className="text-sm mt-1" style={{ color: "#2D6A4F" }}>
              Canal view Marquee, Gulshan E Noor, Sahiwal
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
