import { Suspense, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { watches } from "@/lib/chronolux/watchData";
import { ErrorBoundary } from "./ErrorBoundary";
import { MiniWatch3D } from "./MiniWatch3D";
import { useIsMobile } from "@/hooks/useIsMobile";

export function Collection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isMobile = useIsMobile();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".watch-card", {
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        z: -200, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power4.out",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isMobile) return;
    let cleanups: (() => void)[] = [];
    (async () => {
      const VanillaTilt = (await import("vanilla-tilt")).default;
      cardsRef.current.forEach((c) => {
        if (!c) return;
        VanillaTilt.init(c, { max: 12, speed: 400, glare: true, "max-glare": 0.25, scale: 1.03, perspective: 1000 });
        cleanups.push(() => (c as unknown as { vanillaTilt?: { destroy: () => void } }).vanillaTilt?.destroy());
      });
    })();
    return () => cleanups.forEach((f) => f());
  }, [isMobile]);

  return (
    <section ref={sectionRef} id="collection" className="relative py-32 px-6" style={{ perspective: 1200 }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="caption mb-4">Six decades of mechanical mastery</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            The Collection
          </h2>
        </div>
        <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          {watches.map((w, i) => (
            <div
              key={w.name}
              ref={(el) => { cardsRef.current[i] = el; }}
              data-cursor="card"
              className="watch-card group glass-panel rounded-2xl p-6 flex flex-col"
              style={{ transformStyle: "preserve-3d", transition: "transform .5s cubic-bezier(0.34,1.56,0.64,1), box-shadow .4s" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 0 30px rgba(201,168,76,0.3), inset 0 0 30px rgba(201,168,76,0.05)";
              }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = ""; }}
            >
              <div className="h-32 w-32 mx-auto mb-5" style={{ transform: "translateZ(40px)" }}>
                <ErrorBoundary fallback={<div className="w-full h-full rounded-full" style={{ background: "radial-gradient(circle,#C9A84C,#8B6914)" }} />}>
                  <Suspense fallback={null}>
                    <MiniWatch3D />
                  </Suspense>
                </ErrorBoundary>
              </div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 600, color: "var(--color-silver)" }}>{w.name}</h3>
                <span className="caption px-2 py-1 rounded-full" style={{ border: "1px solid rgba(201,168,76,0.4)", fontSize: 10 }}>{w.year}</span>
              </div>
              <p style={{ color: "var(--color-silver-muted)", fontStyle: "italic", fontSize: 14, lineHeight: 1.6 }} className="mb-6">
                "{w.quote}"
              </p>
              <div className="mt-auto flex items-center justify-between">
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 700, color: "#C9A84C" }}>{w.price}</div>
                  <div className="flex gap-1 mt-1">
                    {Array.from({ length: 3 }, (_, k) => (
                      <span key={k} className="block w-1.5 h-1.5 rounded-full" style={{ background: k < w.condition ? "#C9A84C" : "rgba(201,168,76,0.2)" }} />
                    ))}
                  </div>
                </div>
                <button
                  className="text-xs tracking-widest uppercase px-3 py-2 rounded-full transition-all opacity-80 group-hover:opacity-100"
                  style={{ border: "1px solid rgba(201,168,76,0.4)", color: "#C9A84C" }}
                >
                  View Details →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
