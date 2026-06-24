import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const links = [
  { href: "#collection", label: "Collection" },
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

function MagneticLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null);
  return (
    <a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={(e) => {
        const el = ref.current; if (!el) return;
        const r = el.getBoundingClientRect();
        const x = e.clientX - (r.left + r.width / 2);
        const y = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      }}
      onMouseLeave={() => {
        const el = ref.current; if (!el) return;
        el.style.transition = "transform .5s cubic-bezier(0.34, 1.56, 0.64, 1)";
        el.style.transform = "translate(0,0)";
        setTimeout(() => { if (el) el.style.transition = ""; }, 500);
      }}
      className="text-silver-muted hover:text-gold transition-colors text-sm tracking-wide inline-block"
      style={{ color: "var(--color-silver-muted)" }}
    >
      {label}
    </a>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <nav
        className="fixed left-1/2 -translate-x-1/2 z-[1000] rounded-full hidden md:flex items-center gap-7 px-7 py-3 transition-all"
        style={{
          top: 24,
          background: scrolled ? "rgba(10,10,15,0.88)" : "rgba(10,10,15,0.55)",
          backdropFilter: "blur(20px)",
          border: `1px solid rgba(201,168,76,${scrolled ? 0.35 : 0.2})`,
          boxShadow: scrolled ? "0 10px 40px rgba(0,0,0,0.4)" : "none",
        }}
      >
        <a href="#top" className="flex items-baseline gap-2 mr-2">
          <span style={{ fontFamily: "var(--font-display)", color: "#C9A84C", fontSize: 22, fontWeight: 700, letterSpacing: -0.5 }}>CL</span>
          <span style={{ fontFamily: "var(--font-sans)", color: "var(--color-silver)", fontSize: 13, fontWeight: 300, letterSpacing: 2 }}>CHRONOLUX</span>
        </a>
        {links.map((l) => (
          <MagneticLink key={l.href} href={l.href} label={l.label} />
        ))}
        <a href="#contact" className="relative overflow-hidden ml-2 px-5 py-2 rounded-full text-sm font-medium" style={{ background: "linear-gradient(135deg,#8B6914,#C9A84C)", color: "#0A0A0F" }}>
          <span className="relative z-10">Visit Boutique</span>
        </a>
      </nav>

      {/* Mobile */}
      <div className="md:hidden fixed top-4 left-4 right-4 z-[1000] flex items-center justify-between glass-panel rounded-full px-5 py-3">
        <span style={{ fontFamily: "var(--font-display)", color: "#C9A84C", fontWeight: 700, fontSize: 20 }}>CL</span>
        <button onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" style={{ color: "var(--color-gold)" }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ rotateY: 90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: -90, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="md:hidden fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8"
            style={{ background: "#0A0A0F", transformOrigin: "center center" }}
          >
            {links.map((l, i) => (
              <motion.a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                initial={{ x: -60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                style={{ fontFamily: "var(--font-display)", color: "var(--color-silver)", fontSize: 36 }}
              >
                {l.label}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
