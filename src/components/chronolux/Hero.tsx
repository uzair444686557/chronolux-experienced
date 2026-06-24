import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { ErrorBoundary } from "./ErrorBoundary";
import { GoldSpinner } from "./GoldSpinner";
import { ParticleField } from "./ParticleField";

const FloatingWatchScene = lazy(() => import("./FloatingWatchScene").then((m) => ({ default: m.FloatingWatchScene })));

function Letters({ text, delay = 0, className, stagger = 0.05 }: { text: string; delay?: number; className?: string; stagger?: number }) {
  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((ch, i) => (
        <motion.span
          key={i}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: delay + i * stagger }}
          style={{ display: "inline-block", whiteSpace: "pre" }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative w-full overflow-hidden" style={{ height: "100vh", background: "#0A0A0F" }}>
      <ParticleField />
      <ErrorBoundary>
        <Suspense fallback={<div className="absolute inset-0 flex items-center justify-center"><GoldSpinner /></div>}>
          <FloatingWatchScene />
        </Suspense>
      </ErrorBoundary>

      {/* Radial vignette */}
      <div className="absolute inset-0 pointer-events-none" style={{
        zIndex: 3,
        background: "radial-gradient(ellipse at 50% 60%, transparent 35%, rgba(10,10,15,0.85) 80%)",
      }} />

      <div className="relative h-full flex flex-col items-center justify-center text-center px-6" style={{ zIndex: 5 }}>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="caption mb-6">
          EST. 1987 · KARACHI · PAKISTAN
        </motion.div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 0.95 }} className="text-[88px] md:text-[120px]">
          <span className="block text-gold-gradient"><Letters text="Time" delay={0.4} /></span>
          <span className="block text-gold-gradient"><Letters text="Elevated." delay={0.7} stagger={0.07} /></span>
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6, duration: 0.8 }}
          className="mt-8 max-w-[480px] text-base md:text-lg"
          style={{ color: "var(--color-silver-muted)", lineHeight: 1.8, fontWeight: 300 }}
        >
          Where the soul of Seiko meets the prestige of Omega.<br />
          Handpicked vintage timepieces for the discerning collector.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }} className="mt-10 flex flex-wrap gap-4 justify-center">
          <motion.a
            href="#collection"
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(201,168,76,0.45)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="px-8 py-4 rounded-full text-sm font-semibold tracking-wide"
            style={{ background: "linear-gradient(135deg,#8B6914,#C9A84C,#E8C97A)", color: "#0A0A0F" }}
          >
            Explore Collection
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full text-sm font-semibold tracking-wide transition-colors"
            style={{ border: "1px solid rgba(201,168,76,0.45)", color: "#C9A84C" }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "#C9A84C"; (e.currentTarget as HTMLAnchorElement).style.color = "#0A0A0F"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "#C9A84C"; }}
          >
            Our Story
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ zIndex: 5 }}
      >
        <span className="caption" style={{ fontSize: 10 }}>Scroll to Discover</span>
        <ChevronDown size={20} color="#C9A84C" style={{ animation: "chrono-bounce 1.8s ease-in-out infinite" }} />
      </motion.div>
    </section>
  );
}
