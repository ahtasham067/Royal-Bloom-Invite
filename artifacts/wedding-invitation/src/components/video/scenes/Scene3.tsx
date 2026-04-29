import { motion } from "framer-motion";
import { Divider } from "../Ornaments";

const viewport = { once: true, amount: 0.4 } as const;

export function Scene3() {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={viewport}
      transition={{ duration: 1 }}
      className="relative w-full h-screen snap-start snap-always flex flex-col items-center justify-center z-20 px-6 md:px-12"
    >
      {/* Chandelier light effect — gold bloom from top */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[55vh] bg-[radial-gradient(ellipse_at_top,rgba(212,175,106,0.2)_0%,transparent_70%)] pointer-events-none" />
      {/* Emerald ambient from below */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[40vh] bg-[radial-gradient(ellipse_at_bottom,rgba(26,71,49,0.3)_0%,transparent_70%)] pointer-events-none" />

      {/* Heading */}
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="font-body text-center leading-relaxed mb-6 md:mb-8 text-sm md:text-base max-w-[85vw] md:max-w-[580px]"
        style={{ color: "rgba(245,240,232,0.88)", letterSpacing: "0.08em" }}
      >
        <span className="font-bold" style={{ color: "#F5F0E8" }}>Mr. and Mrs. Mirza Muhammad Naeem</span>
        {" "}invite you to attend the wedding ceremony of their beloved son.
      </motion.p>

      {/* AYESHA — slide from left */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewport}
        transition={{ duration: 1.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="w-full text-center"
      >
        <h1
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-wide md:tracking-widest"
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

      {/* Ampersand */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={viewport}
        transition={{
          duration: 1,
          delay: 1.2,
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className="my-2 md:my-4 text-3xl md:text-5xl lg:text-6xl font-display"
        style={{ color: "#D4AF6A" }}
      >
        with
      </motion.div>

      {/* MISBAH — slide from right */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewport}
        transition={{ duration: 1.5, delay: 1.7, ease: [0.16, 1, 0.3, 1] }}
        className="w-full text-center"
      >
        <h1
          className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-light tracking-wide md:tracking-widest"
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
        whileInView={{ opacity: 1, y: 0 }}
        viewport={viewport}
        transition={{ duration: 1, delay: 3.2 }}
        className="mt-6 md:mt-10 text-center w-full"
      >
        <Divider className="w-48 md:w-64 mx-auto text-gold-primary mb-4 md:mb-6" />
        <p className="font-body text-ivory/80 tracking-[0.2em] md:tracking-[0.3em] uppercase text-xs md:text-base font-light">
          Request the honour of your presence
        </p>
      </motion.div>
    </motion.section>
  );
}
