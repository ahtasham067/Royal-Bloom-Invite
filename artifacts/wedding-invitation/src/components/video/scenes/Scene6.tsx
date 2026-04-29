import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { Divider } from "../Ornaments";

const viewport = { once: true, amount: 0.4 } as const;

export function Scene6() {
  return (
    <motion.section
      initial={{ opacity: 0, x: 100 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={viewport}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full h-screen snap-start snap-always flex items-center justify-center z-20"
    >
      <motion.div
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
          WALIMA
        </motion.h2>

        <Divider className="w-20 mx-auto text-gold-primary mb-5 md:mb-7 relative" />

        <div className="space-y-3 md:space-y-5 font-body relative">

          {/* Date — single row */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center flex-wrap gap-x-3 gap-y-1"
          >
            <p
              className="text-sm md:text-base font-bold tracking-widest"
              style={{ color: "#1A4731" }}
            >
              MONDAY, 11TH MAY 2026
            </p>
            <span
              className="hidden sm:inline h-px w-4 opacity-40"
              style={{ backgroundColor: "#9B7F3C" }}
            />
            <p className="text-sm md:text-base" style={{ color: "#2D6A4F" }}>
              6:00 PM – 9:00 PM
            </p>
          </motion.div>

          {/* Venue — stacked: label + address + CTA pill */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ delay: 1.2 }}
            className="flex flex-col items-center gap-y-1"
          >
            <p
              className="text-xs tracking-[0.15em] uppercase font-semibold"
              style={{ color: "#9B7F3C" }}
            >
              VENUE
            </p>
            <p
              className="text-sm md:text-base"
              style={{ color: "#2D6A4F" }}
            >
              Canal View Club, Gulshan-e-Noor, Sahiwal.
            </p>
            <a
              href="https://maps.app.goo.gl/CnRqzqppjujGfmqn7?g_st=aw"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Canal View Club on Google Maps (opens in new tab)"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 mt-2 text-[11px] md:text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary focus-visible:ring-offset-2"
              style={{
                color: "#1A4731",
                border: "1px solid rgba(212,175,106,0.5)",
                backgroundColor: "transparent",
              }}
              onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(212,175,106,1)";
                el.style.backgroundColor = "rgba(212,175,106,0.1)";
              }}
              onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) => {
                const el = e.currentTarget;
                el.style.borderColor = "rgba(212,175,106,0.5)";
                el.style.backgroundColor = "transparent";
              }}
            >
              <MapPin
                size={14}
                strokeWidth={1.75}
                className="text-gold-primary shrink-0"
                aria-hidden="true"
              />
              View on Google Maps
              <ArrowUpRight
                size={12}
                strokeWidth={2}
                className="shrink-0 opacity-60"
                style={{ color: "#2D6A4F" }}
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Hosted by */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={viewport}
            transition={{ delay: 1.5 }}
            className="pt-1"
          >
            <p
              className="text-xs tracking-[0.2em] uppercase"
              style={{ color: "#9B7F3C" }}
            >
              Hosted by
            </p>
            <p
              className="font-display text-xl md:text-2xl italic mt-1"
              style={{ color: "#1A4731" }}
            >
              Mirza Muhammad Naeem
            </p>
          </motion.div>
        </div>
      </motion.div>
    </motion.section>
  );
}
