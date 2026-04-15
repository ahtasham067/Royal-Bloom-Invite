import { motion } from "framer-motion";
import { Medallion, Divider } from "../Ornaments";

export function Scene7() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 1.5 }}
      className="absolute inset-0 flex items-center justify-center z-20"
    >
      {/* Watermark names */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <h1 className="font-display text-[15vw] leading-none whitespace-nowrap font-bold text-center text-gold-primary">
          Ahtasham Naeem with Misbah Afzal
        </h1>
      </div>

      {/* Emerald ambient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(26,71,49,0.4)_0%,transparent_65%)] pointer-events-none" />

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.5, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-[90vw] max-w-[800px] py-8 px-5 md:py-16 md:px-8 text-center"
      >
        <Medallion className="w-12 h-12 md:w-16 md:h-16 mx-auto text-gold-primary mb-5 md:mb-8 animate-pulse-glow" />

        <h2 className="font-body tracking-[0.25em] md:tracking-[0.3em] text-base md:text-2xl text-ivory/90 font-light mb-5 md:mb-8 uppercase">
          We await your gracious presence
        </h2>

        <Divider className="w-full max-w-xs md:max-w-md mx-auto text-gold-primary mb-6 md:mb-10" />

        <div className="space-y-4 md:space-y-5 font-body text-ivory/85 font-light tracking-wider">
          <p className="text-sm md:text-base">RSVP by 15th April 2026</p>

          <div className="space-y-3 pt-1">
            {/* Kashif Rafique — 03216953795 (first) */}
            <div className="flex items-center justify-center flex-wrap gap-x-2 gap-y-1">
              <span
                className="text-xs md:text-sm tracking-[0.12em] uppercase"
                style={{ color: "rgba(245,240,232,0.65)" }}
              >
                Kashif Rafique
              </span>
              <span
                className="h-px w-4 opacity-40"
                style={{ backgroundColor: "#D4AF6A", display: "inline-block" }}
              />
              <span className="text-sm md:text-lg" style={{ color: "#EDD890" }}>
                +92 321 6953795
              </span>
            </div>

            {/* Ikram Naeem — 03228734118 (second) */}
            <div className="flex items-center justify-center flex-wrap gap-x-2 gap-y-1">
              <span
                className="text-xs md:text-sm tracking-[0.12em] uppercase"
                style={{ color: "rgba(245,240,232,0.65)" }}
              >
                Ikram Naeem
              </span>
              <span
                className="h-px w-4 opacity-40"
                style={{ backgroundColor: "#D4AF6A", display: "inline-block" }}
              />
              <span className="text-sm md:text-lg" style={{ color: "#EDD890" }}>
                +92 322 8734118
              </span>
            </div>
          </div>

          <p className="text-xs md:text-sm italic opacity-75 pt-1">
            For inquiries, kindly contact the family
          </p>
        </div>

        {/* Emerald-gold gradient rule */}
        <div
          className="mt-8 md:mt-16 w-full h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, #2D6A4F, #D4AF6A, #2D6A4F, transparent)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
