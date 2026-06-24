import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 2847, label: "Timepieces Authenticated", suffix: "" },
  { value: 38, label: "Years of Expertise", suffix: "" },
  { value: 6, label: "Countries of Collectors", suffix: "" },
  { value: 99.2, label: "Satisfaction", suffix: "%", decimals: 1 },
];

function Counter({ value, suffix = "", decimals = 0, start }: { value: number; suffix?: string; decimals?: number; start: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    const duration = 2500;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(2, -10 * t);
      setV(value * eased);
      if (t < 1) raf = requestAnimationFrame(step);
      else setV(value);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, value]);
  return (
    <span style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px,7vw,80px)", fontWeight: 700, color: "#C9A84C", letterSpacing: "-0.02em" }}>
      {decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString()}{suffix}
    </span>
  );
}

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const [start, setStart] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStart(true); io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section
      ref={ref}
      className="relative py-32 px-6 overflow-hidden"
      style={{
        background: `radial-gradient(ellipse at 20% 50%, rgba(201,168,76,0.08) 0%, transparent 60%),
                     radial-gradient(ellipse at 80% 50%, rgba(139,26,26,0.06) 0%, transparent 60%),
                     #0D1420`,
      }}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-y-12">
        {stats.map((s, i) => (
          <div key={s.label} className="relative text-center px-4">
            <Counter value={s.value} suffix={s.suffix} decimals={s.decimals ?? 0} start={start} />
            <div className="caption mt-3" style={{ fontSize: 11, color: "var(--color-silver-muted)" }}>{s.label}</div>
            {i < stats.length - 1 && (
              <div
                className="hidden md:block absolute top-1/2 right-0 -translate-y-1/2"
                style={{
                  height: 60,
                  width: 1,
                  background: "linear-gradient(180deg, transparent, rgba(201,168,76,0.5), transparent)",
                  transform: `translateY(-50%) scaleY(${start ? 1 : 0})`,
                  transformOrigin: "center",
                  transition: "transform 1.2s ease 0.3s",
                }}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
