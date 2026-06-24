import { Suspense, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ErrorBoundary } from "./ErrorBoundary";
import { GearMechanism3D } from "./GearMechanism3D";

const paragraphs = [
  "We believe a vintage watch is not merely a timekeeping device — it is a portal. A portal to the workshop where a craftsman spent three days aligning hairspring coils by hand.",
  "Founded in 1987 in Karachi, ChronoLux has authenticated over 2,800 timepieces. Each watch in our collection carries provenance documentation, full service history, and our signature guarantee.",
  "We specialise in Seiko's golden era (1960–1980) and Omega's pre-quartz mastery — the last decades before mass production dimmed the light of mechanical artistry.",
];

export function About() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".about-line", {
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
        y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
      });
      gsap.from(".about-3d-panel", {
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
        rotateY: -45, opacity: 0, duration: 1.2, ease: "power3.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} id="about" className="relative py-32 px-6" style={{ background: "#0A0A0F" }}>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="about-3d-panel relative h-[460px] glass-panel rounded-3xl overflow-hidden" style={{ perspective: 1200 }}>
          <ErrorBoundary fallback={<div className="absolute inset-0" style={{ background: "radial-gradient(circle,#C9A84C22,#0A0A0F)" }} />}>
            <Suspense fallback={null}>
              <GearMechanism3D />
            </Suspense>
          </ErrorBoundary>
        </div>
        <div className="relative">
          <span
            aria-hidden
            className="absolute -top-16 -left-6 pointer-events-none select-none"
            style={{ fontFamily: "var(--font-display)", fontSize: 320, lineHeight: 0.7, color: "rgba(201,168,76,0.06)", fontWeight: 900 }}
          >
            “
          </span>
          <div className="caption mb-4 about-line">Our Philosophy</div>
          <h2 className="about-line" style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,5vw,64px)", fontWeight: 700, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
            Every Second Tells a Story.
          </h2>
          <div className="mt-8 space-y-6">
            {paragraphs.map((p, i) => (
              <p key={i} className="about-line" style={{ color: "var(--color-silver-muted)", lineHeight: 1.8, fontSize: 16, maxWidth: 540 }}>
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
