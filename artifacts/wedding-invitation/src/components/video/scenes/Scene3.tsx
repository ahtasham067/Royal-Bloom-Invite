import { motion } from "framer-motion";
import { Divider } from "../Ornaments";

export function Scene3() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(20px)" }}
      transition={{ duration: 1 }}
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
    >
      {/* Chandelier light effect — gold bloom from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[55vh] bg-[radial-gradient(ellipse_at_top,rgba(212,175,106,0.2)_0%,transparent_70%)] pointer-events-none" />
      {/* Emerald ambient from below */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[40vh] bg-[radial-gradient(ellipse_at_bottom,rgba(26,71,49,0.3)_0%,transparent_70%)] pointer-events-none" />

      {/* AYESHA — wipe from left */}
      <motion.div
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1
          className="font-display text-7xl md:text-9xl font-light tracking-widest text-center"
          style={{
            backgroundImage: "linear-gradient(to bottom, #F5F0E8, #D4AF6A)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Ahtasham Naeem
        </h1>
      </motion.div>

      {/* Ampersand — emerald diamond shape ornament */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 1,
          delay: 1,
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className="my-4 text-4xl md:text-6xl font-display"
        style={{ color: "#D4AF6A" }}
      >
        &
      </motion.div>

      {/* ZUBAIR — wipe from right */}
      <motion.div
        initial={{ clipPath: "inset(0 0 0 100%)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.5, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1
          className="font-display text-7xl md:text-9xl font-light tracking-widest text-center"
          style={{
            backgroundImage: "linear-gradient(to bottom, #F5F0E8, #D4AF6A)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Misbah Afzal
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 3 }}
        className="mt-12 text-center"
      >
        <Divider className="w-64 mx-auto text-gold-primary mb-6" />
        <p className="font-body text-ivory/80 tracking-[0.3em] uppercase text-sm md:text-lg font-light">
          Request the honour of your presence
        </p>
      </motion.div>
    </motion.div>
  );
}
