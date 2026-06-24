import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "@/hooks/useIsMobile";

const TRAIL_LEN = 8;

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [variant, setVariant] = useState<"default" | "button" | "text" | "card">("default");
  const burstHostRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    if (isMobile) return;
    document.body.style.cursor = "none";
    return () => { document.body.style.cursor = ""; };
  }, [isMobile]);

  useEffect(() => {
    if (isMobile) return;
    const target = { x: 0, y: 0 };
    const ring = { x: 0, y: 0 };
    const trail = Array.from({ length: TRAIL_LEN }, () => ({ x: 0, y: 0 }));

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX; target.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX - 3}px, ${e.clientY - 3}px, 0)`;
      }
      const el = e.target as HTMLElement | null;
      if (el?.closest("button, a, [data-cursor='button']")) setVariant("button");
      else if (el?.closest("[data-cursor='card']")) setVariant("card");
      else if (el?.closest("input, textarea, select, [data-cursor='text']")) setVariant("text");
      else setVariant("default");
    };

    const onClick = (e: MouseEvent) => {
      const host = burstHostRef.current;
      if (!host) return;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const p = document.createElement("div");
        p.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:4px;height:4px;border-radius:9999px;background:#C9A84C;pointer-events:none;z-index:9998;opacity:1;transition:transform .45s ease-out,opacity .45s ease-out;`;
        host.appendChild(p);
        requestAnimationFrame(() => {
          p.style.transform = `translate(${Math.cos(a) * 32}px, ${Math.sin(a) * 32}px)`;
          p.style.opacity = "0";
        });
        setTimeout(() => p.remove(), 500);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("click", onClick);

    let raf = 0;
    const loop = () => {
      ring.x += (target.x - ring.x) * 0.12;
      ring.y += (target.y - ring.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x - 20}px, ${ring.y - 20}px, 0)`;
      }
      // trail
      let prev = { x: ring.x, y: ring.y };
      for (let i = 0; i < TRAIL_LEN; i++) {
        trail[i].x += (prev.x - trail[i].x) * (0.25 - i * 0.02);
        trail[i].y += (prev.y - trail[i].y) * (0.25 - i * 0.02);
        const el = trailRefs.current[i];
        if (el) el.style.transform = `translate3d(${trail[i].x - 2}px, ${trail[i].y - 2}px, 0)`;
        prev = trail[i];
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("click", onClick);
    };
  }, [isMobile]);

  if (isMobile) return null;

  const ringStyle: React.CSSProperties = (() => {
    const base: React.CSSProperties = {
      position: "fixed", top: 0, left: 0, width: 40, height: 40,
      borderRadius: 9999, border: "1.5px solid rgba(201,168,76,0.6)",
      pointerEvents: "none", zIndex: 9999,
      transition: "width .25s ease, height .25s ease, background .25s ease, border-color .25s ease, opacity .25s ease",
      mixBlendMode: "normal",
    };
    if (variant === "button") return { ...base, width: 60, height: 60, background: "rgba(201,168,76,0.15)", borderColor: "rgba(201,168,76,0.9)" };
    if (variant === "text") return { ...base, width: 24, height: 24, borderWidth: 2 };
    if (variant === "card") return { ...base, width: 50, height: 50, borderColor: "#E8C97A" };
    return base;
  })();

  return (
    <>
      <div ref={ringRef} style={ringStyle} />
      <div
        ref={dotRef}
        style={{
          position: "fixed", top: 0, left: 0, width: 6, height: 6, borderRadius: 9999,
          background: "#C9A84C", pointerEvents: "none", zIndex: 9999,
          opacity: variant === "text" ? 0 : 1, transition: "opacity .2s",
        }}
      />
      {Array.from({ length: TRAIL_LEN }, (_, i) => (
        <div
          key={i}
          ref={(el) => { trailRefs.current[i] = el; }}
          style={{
            position: "fixed", top: 0, left: 0, width: 4, height: 4, borderRadius: 9999,
            background: "#C9A84C", pointerEvents: "none", zIndex: 9997,
            opacity: 0.5 - i * 0.055,
          }}
        />
      ))}
      <div ref={burstHostRef} />
    </>
  );
}
