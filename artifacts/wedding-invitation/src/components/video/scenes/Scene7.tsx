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
        className="relative w-[90vw] max-w-[800px] py-16 px-8 text-center"
      >
        <Medallion className="w-16 h-16 mx-auto text-gold-primary mb-8 animate-pulse-glow" />

        <h2 className="font-body tracking-[0.3em] text-xl md:text-2xl text-ivory/90 font-light mb-8 uppercase">
          We await your gracious presence
        </h2>

        <Divider className="w-full max-w-md mx-auto text-gold-primary mb-10" />

        <div className="space-y-5 font-body text-ivory/85 font-light tracking-wider">
          <p>RSVP by 15th April 2026</p>

          <div className="space-y-3 pt-1">
            {/* Kashif Rafique — 03216953795 (first) */}
            <div className="flex items-center justify-center gap-3">
              <span
                className="text-xs md:text-sm tracking-[0.15em] uppercase"
                style={{ color: "rgba(245,240,232,0.65)" }}
              >
                Kashif Rafique
              </span>
              <span
                className="h-px w-4 opacity-40"
                style={{ backgroundColor: "#D4AF6A", display: "inline-block" }}
              />
              <span className="text-base md:text-lg" style={{ color: "#EDD890" }}>
                +92 321 6953795
              </span>
            </div>

            {/* Ikram Naeem — 03228734118 (second) */}
            <div className="flex items-center justify-center gap-3">
              <span
                className="text-xs md:text-sm tracking-[0.15em] uppercase"
                style={{ color: "rgba(245,240,232,0.65)" }}
              >
                Ikram Naeem
              </span>
              <span
                className="h-px w-4 opacity-40"
                style={{ backgroundColor: "#D4AF6A", display: "inline-block" }}
              />
              <span className="text-base md:text-lg" style={{ color: "#EDD890" }}>
                +92 322 8734118
              </span>
            </div>
          </div>

          <p className="text-sm italic opacity-75 pt-2">
            For inquiries, kindly contact the family
          </p>
        </div>

        {/* Emerald-gold gradient rule */}
        <div
          className="mt-16 w-full h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, #2D6A4F, #D4AF6A, #2D6A4F, transparent)",
          }}
        />

        <p
          className="mt-6 text-xs tracking-widest uppercase"
          style={{ color: "rgba(212,175,106,0.55)" }}
        >
          Kindly present this invitation at the venue
        </p>
      </motion.div>
    </motion.div>
  );
}
