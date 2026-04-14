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

        <div className="space-y-5 font-body text-lg relative">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
          >
            <p className="font-bold tracking-widest" style={{ color: "#1A4731" }}>
              SUNDAY, 10TH MAY 2026
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-center gap-3">
              <span className="text-xs tracking-[0.15em] uppercase font-semibold" style={{ color: "#9B7F3C" }}>
                Sehra Bandi
              </span>
              <span className="h-px w-6 opacity-40" style={{ backgroundColor: "#1A4731" }} />
              <span className="text-sm font-medium" style={{ color: "#2D6A4F" }}>
                2:00 PM
              </span>
            </div>
            <div className="flex items-center justify-center gap-3">
              <span className="text-xs tracking-[0.15em] uppercase font-semibold" style={{ color: "#9B7F3C" }}>
                Departure of Barat
              </span>
              <span className="h-px w-6 opacity-40" style={{ backgroundColor: "#1A4731" }} />
              <span className="text-sm font-medium" style={{ color: "#2D6A4F" }}>
                2:45 PM
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
