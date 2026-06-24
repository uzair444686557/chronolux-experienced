import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Instagram, Twitter, MessageCircle, MapPin, Phone, Mail } from "lucide-react";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        scrollTrigger: { trigger: ref.current, start: "top bottom" },
        y: 100, opacity: 0, duration: 1, ease: "power3.out",
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={ref} className="relative pt-20 pb-10 px-6" style={{ background: "#0A0A0F" }}>
      {/* Wave divider */}
      <svg className="absolute -top-1 left-0 w-full" viewBox="0 0 1440 80" preserveAspectRatio="none" style={{ height: 40 }}>
        <path d="M0,40 C320,80 480,0 720,40 C960,80 1120,0 1440,40 L1440,80 L0,80 Z" fill="#0A0A0F" />
        <path d="M0,40 C320,80 480,0 720,40 C960,80 1120,0 1440,40" stroke="rgba(201,168,76,0.3)" strokeWidth="1.5" fill="none" />
      </svg>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-baseline gap-2 mb-4">
            <span style={{ fontFamily: "var(--font-display)", color: "#C9A84C", fontWeight: 900, fontSize: 56, letterSpacing: -2, lineHeight: 1 }}>CL</span>
          </div>
          <div style={{ fontFamily: "var(--font-display)", fontSize: 22, color: "var(--color-silver)" }}>ChronoLux</div>
          <p className="mt-2" style={{ color: "var(--color-silver-muted)", fontSize: 14, lineHeight: 1.7, maxWidth: 280 }}>
            Time, Elevated. Since 1987.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { I: Instagram, label: "Instagram" },
              { I: Twitter, label: "Twitter" },
              { I: MessageCircle, label: "WhatsApp" },
            ].map(({ I, label }) => (
              <a
                key={label}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-transform"
                style={{ border: "1px solid rgba(201,168,76,0.35)", color: "#C9A84C", transformStyle: "preserve-3d" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "rotateY(360deg)"; e.currentTarget.style.transition = "transform .8s cubic-bezier(0.34,1.56,0.64,1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "rotateY(0deg)"; }}
              >
                <I size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <div className="caption mb-5">Quick Links</div>
          <ul className="space-y-3">
            {["Collection", "About", "Services", "Authentication", "Contact"].map((l) => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="transition-colors" style={{ color: "var(--color-silver-muted)" }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#C9A84C"; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "var(--color-silver-muted)"; }}
                >{l}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="caption mb-5">Contact</div>
          <ul className="space-y-3" style={{ color: "var(--color-silver-muted)" }}>
            <li className="flex items-center gap-2"><MapPin size={14} color="#C9A84C" /> Karachi, Pakistan</li>
            <li className="flex items-center gap-2"><Phone size={14} color="#C9A84C" /> +92 300 CHRONOLUX</li>
            <li className="flex items-center gap-2"><Mail size={14} color="#C9A84C" /> hello@chronolux.pk</li>
            <li className="caption mt-4" style={{ fontSize: 10 }}>Viewing by appointment only</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}>
        <p style={{ color: "var(--color-silver-muted)", fontSize: 12 }}>© 2026 ChronoLux. All rights reserved.</p>
        <div className="flex gap-5">
          <a href="#" style={{ color: "var(--color-silver-muted)", fontSize: 12 }}>Privacy Policy</a>
          <a href="#" style={{ color: "var(--color-silver-muted)", fontSize: 12 }}>Terms of Service</a>
        </div>
        <p className="caption" style={{ fontSize: 10 }}>Crafted with precision in Karachi 🇵🇰</p>
      </div>
    </footer>
  );
}
