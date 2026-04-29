import { motion } from "framer-motion";
import { Divider } from "../Ornaments";

const viewport = { once: true, amount: 0.4 } as const;

export function Scene5() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewport}
      transition={{ duration: 0.8 }}
      className="relative w-full h-screen snap-start snap-always flex items-center justify-center z-20"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={viewport}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[88vw] max-w-[700px] rounded-[36px] shadow-2xl px-6 py-8 md:px-12 md:py-12 text-center"
        style={{
          background:
            "linear-gradient(135deg, #F5F0E8 0%, #EAF0EC 60%, #F5F0E8 100%)",
          boxShadow:
            "0 20px 80px rgba(26,71,49,0.35), 0 0 0 1px rgba(212,175,106,0.25)",
        }}
      >
        <div
          className="absolute inset-3 rounded-[28px]"
          style={{ border: "1.5px solid rgba(26,71,49,0.2)" }}
        />
        <div
          className="absolute inset-5 rounded-[24px]"
          style={{ border: "1px solid rgba(212,175,106,0.3)" }}
        />
        <div className="absolute inset-0 texture-overlay opacity-20" />

        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewport}
          transition={{ delay: 0.5, duration: 1 }}
          className="font-display text-4xl md:text-6xl mb-4 mt-2 relative tracking-widest"
          style={{ color: "#1A4731" }}
        >
          BARAT
        </motion.h2>

        <Divider className="w-20 mx-auto text-gold-primary mb-5 md:mb-7 relative" />

        <div className="space-y-3 md:space-y-5 font-body relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ delay: 0.9 }}
          >
            <p
              className="text-sm md:text-base font-bold tracking-widest"
              style={{ color: "#1A4731" }}
            >
              SUNDAY, 10TH MAY 2026
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ delay: 1.1 }}
            className="space-y-2"
          >
            {/* Sehra Bandi — single row */}
            <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1">
              <span
                className="text-xs tracking-[0.12em] uppercase font-semibold"
                style={{ color: "#9B7F3C" }}
              >
                Sehra Bandi
              </span>
              <span
                className="hidden sm:inline h-px w-5 opacity-40"
                style={{ backgroundColor: "#1A4731" }}
              />
              <span
                className="text-sm md:text-base font-medium"
                style={{ color: "#2D6A4F" }}
              >
                11:30 AM
              </span>
            </div>

            {/* Departure — single row */}
            <div className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1">
              <span
                className="text-xs tracking-[0.12em] uppercase font-semibold"
                style={{ color: "#9B7F3C" }}
              >
                Departure of Barat
              </span>
              <span
                className="hidden sm:inline h-px w-5 opacity-40"
                style={{ backgroundColor: "#1A4731" }}
              />
              <span
                className="text-sm md:text-base font-medium"
                style={{ color: "#2D6A4F" }}
              >
                12:00 PM
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
