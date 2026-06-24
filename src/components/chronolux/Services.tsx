import { Suspense, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ErrorBoundary } from "./ErrorBoundary";
import { ServiceIcon3D } from "./ServiceIcon3D";

const services = [
  { kind: "shield" as const, title: "Authentication", body: "Every piece verified by master horologists using Swiss-standard equipment." },
  { kind: "gear" as const, title: "Restoration", body: "Movement servicing, case polishing, and dial restoration to original spec." },
  { kind: "crystal" as const, title: "Acquisition", body: "Sell or consign your timepiece. We handle valuation, photography, and sale." },
];

export function Services() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        scrollTrigger: { trigger: ref.current, start: "top 75%" },
        rotateX: 90, opacity: 0, stagger: 0.15, duration: 0.8,
        transformOrigin: "top center", ease: "back.out(1.4)",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="services" className="relative py-32 px-6" style={{ background: "#0D1420", perspective: 1200 }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="caption mb-4">For the discerning</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,5.5vw,68px)", fontWeight: 700, letterSpacing: "-0.02em" }}>What We Offer</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <motion.div
              key={s.title}
              data-cursor="card"
              whileHover={{ y: -20 }}
              transition={{ type: "spring", stiffness: 220, damping: 18 }}
              className="service-card relative glass-panel rounded-2xl p-8 overflow-hidden group"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{
                background: "conic-gradient(from 0deg, transparent 0deg, rgba(201,168,76,0.5) 90deg, transparent 180deg, rgba(201,168,76,0.3) 270deg, transparent 360deg)",
                padding: 1, borderRadius: 16,
                WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                WebkitMaskComposite: "xor", maskComposite: "exclude",
                animation: "chrono-spin 4s linear infinite",
              }} />
              <div className="relative">
                <div className="h-24 w-24 mb-6">
                  <ErrorBoundary fallback={<div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle,#C9A84C,#8B6914)" }} />}>
                    <Suspense fallback={null}>
                      <ServiceIcon3D kind={s.kind} />
                    </Suspense>
                  </ErrorBoundary>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 600, color: "var(--color-silver)" }} className="mb-3">
                  {s.title}
                </h3>
                <p style={{ color: "var(--color-silver-muted)", lineHeight: 1.7, fontSize: 15 }} className="mb-6">
                  {s.body}
                </p>
                <a href="#contact" className="caption inline-block" style={{ fontSize: 11 }}>Learn More →</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
