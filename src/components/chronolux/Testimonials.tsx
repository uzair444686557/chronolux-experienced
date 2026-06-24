import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/chronolux/watchData";

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const n = testimonials.length;

  useEffect(() => {
    const id = setInterval(() => setIdx((i) => (i + 1) % n), 5000);
    return () => clearInterval(id);
  }, [n]);

  const prev = () => setIdx((i) => (i - 1 + n) % n);
  const next = () => setIdx((i) => (i + 1) % n);

  return (
    <section id="testimonials" className="relative py-32 px-6 overflow-hidden" style={{ background: "#0A0A0F" }}>
      <div className="max-w-5xl mx-auto text-center">
        <div className="caption mb-4">From the vault</div>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,5.5vw,68px)", fontWeight: 700, letterSpacing: "-0.02em" }}>
          Voices of Collectors
        </h2>

        <div className="relative mt-16 h-[340px] md:h-[280px]" style={{ perspective: 1400 }}>
          <span aria-hidden className="absolute left-1/2 -translate-x-1/2 -top-8 pointer-events-none select-none" style={{
            fontFamily: "var(--font-display)", fontSize: 200, lineHeight: 0.6, color: "rgba(201,168,76,0.1)", fontWeight: 900,
          }}>"</span>

          {/* Behind cards */}
          {[2, 1].map((depth) => {
            const i = (idx + depth) % n;
            return (
              <motion.div
                key={`bg-${depth}`}
                className="absolute inset-0 mx-auto glass-panel rounded-3xl p-10 max-w-2xl"
                style={{
                  transform: `scale(${depth === 1 ? 0.92 : 0.84}) translateZ(${-60 * depth}px)`,
                  opacity: depth === 1 ? 0.4 : 0.2,
                  filter: `blur(${depth * 2}px)`,
                  pointerEvents: "none",
                }}
              >
                <p style={{ color: "var(--color-silver)" }}>{testimonials[i].quote}</p>
              </motion.div>
            );
          })}

          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, rotateY: -25, z: -100 }}
              animate={{ opacity: 1, rotateY: 0, z: 0 }}
              exit={{ opacity: 0, rotateY: 25, z: -100 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto glass-panel rounded-3xl p-10 md:p-12 max-w-2xl"
              style={{ transformStyle: "preserve-3d" }}
            >
              <p style={{ fontFamily: "var(--font-display)", fontSize: "clamp(20px,2.4vw,28px)", color: "var(--color-silver)", lineHeight: 1.5, fontStyle: "italic" }}>
                "{testimonials[idx].quote}"
              </p>
              <div className="mt-6 caption" style={{ fontSize: 11 }}>
                — {testimonials[idx].author}, {testimonials[idx].city}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-4 mt-10">
          <button onClick={prev} aria-label="Previous" className="w-11 h-11 rounded-full flex items-center justify-center transition-all" style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}>
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)} aria-label={`Slide ${i + 1}`} className="rounded-full transition-all" style={{
                width: i === idx ? 24 : 8, height: 8,
                background: i === idx ? "#C9A84C" : "rgba(201,168,76,0.3)",
              }} />
            ))}
          </div>
          <button onClick={next} aria-label="Next" className="w-11 h-11 rounded-full flex items-center justify-center transition-all" style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
