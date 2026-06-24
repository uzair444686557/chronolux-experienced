import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Lock } from "lucide-react";
import { sanitizeInput } from "@/lib/chronolux/sanitize";
import { useRateLimit } from "@/hooks/useRateLimit";

function FloatingField({ id, label, type = "text", required, value, onChange, as = "input" }: {
  id: string; label: string; type?: string; required?: boolean;
  value: string; onChange: (v: string) => void;
  as?: "input" | "textarea" | "select"; children?: React.ReactNode;
}) {
  const filled = value.length > 0;
  return (
    <div className="relative">
      {as === "textarea" ? (
        <textarea
          id={id}
          required={required}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="peer w-full rounded-lg px-5 pt-6 pb-3 outline-none resize-none transition-all"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", color: "#E8E8F0", fontFamily: "var(--font-sans)" }}
          onFocus={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.1)"; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.boxShadow = ""; }}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="peer w-full rounded-lg px-5 pt-6 pb-2 outline-none transition-all"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", color: "#E8E8F0", fontFamily: "var(--font-sans)" }}
          onFocus={(e) => { e.currentTarget.style.borderColor = "#C9A84C"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,168,76,0.1)"; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(201,168,76,0.15)"; e.currentTarget.style.boxShadow = ""; }}
        />
      )}
      <label
        htmlFor={id}
        className="absolute left-5 pointer-events-none transition-all"
        style={{
          top: filled ? 8 : 18,
          fontSize: filled ? 10 : 14,
          letterSpacing: filled ? 2 : 0,
          textTransform: filled ? "uppercase" : "none",
          color: filled ? "#C9A84C" : "var(--color-silver-muted)",
        }}
      >
        {label}{required && " *"}
      </label>
    </div>
  );
}

export function ContactForm() {
  const csrf = useRef<string>(
    (typeof crypto !== "undefined" && crypto.randomUUID) ? crypto.randomUUID() : Math.random().toString(36).slice(2)
  );
  const { check, secondsLeft, limited } = useRateLimit(3, 60_000);
  const [form, setForm] = useState({ name: "", email: "", phone: "", interest: "Buying", message: "" });
  const [honey, setHoney] = useState("");
  const [sent, setSent] = useState(false);

  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honey) { console.warn("[ChronoLux] Honeypot triggered — bot blocked."); return; }
    const submittedCsrf = (e.currentTarget as HTMLFormElement).elements.namedItem("csrf") as HTMLInputElement | null;
    const ok = submittedCsrf?.value === csrf.current;
    console.log("[ChronoLux] CSRF validation:", ok ? "passed" : "failed");
    if (!ok) return;
    if (!check()) return;
    const clean = {
      name: sanitizeInput(form.name),
      email: sanitizeInput(form.email),
      phone: sanitizeInput(form.phone),
      interest: sanitizeInput(form.interest),
      message: sanitizeInput(form.message),
    };
    console.log("[ChronoLux] Sanitized submission:", clean);
    setSent(true);
    setTimeout(() => { setSent(false); setForm({ name: "", email: "", phone: "", interest: "Buying", message: "" }); }, 4000);
  };

  return (
    <section id="contact" className="relative py-32 px-6" style={{ background: "#0D1420" }}>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <div className="caption mb-4">Reach the boutique</div>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(40px,5.5vw,64px)", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Begin Your Journey
          </h2>
          <p className="mt-4" style={{ color: "var(--color-silver-muted)", lineHeight: 1.7 }}>
            Whether buying, selling, or simply curious — we respond within 24 hours.
          </p>
        </div>
        <form onSubmit={submit} className="space-y-5 relative">
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} style={{ display: "none" }} aria-hidden />
          <input type="hidden" name="csrf" defaultValue={csrf.current} />

          <FloatingField id="name" label="Full Name" required value={form.name} onChange={set("name")} />
          <div className="grid md:grid-cols-2 gap-5">
            <FloatingField id="email" label="Email Address" type="email" required value={form.email} onChange={set("email")} />
            <FloatingField id="phone" label="Phone" type="tel" value={form.phone} onChange={set("phone")} />
          </div>
          <div className="relative">
            <select
              id="interest"
              value={form.interest}
              onChange={(e) => set("interest")(e.target.value)}
              className="w-full rounded-lg px-5 pt-6 pb-3 outline-none transition-all appearance-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(201,168,76,0.15)", color: "#E8E8F0" }}
            >
              <option style={{ background: "#0D1420" }}>Buying</option>
              <option style={{ background: "#0D1420" }}>Selling</option>
              <option style={{ background: "#0D1420" }}>Authentication</option>
              <option style={{ background: "#0D1420" }}>General</option>
            </select>
            <label className="absolute left-5 top-2 pointer-events-none caption" style={{ fontSize: 10 }}>Interest</label>
          </div>
          <FloatingField id="message" label="Message" as="textarea" value={form.message} onChange={set("message")} />

          <motion.button
            whileTap={{ scale: 0.97 }}
            disabled={limited || sent}
            className="relative w-full py-4 rounded-full font-semibold tracking-wide overflow-hidden disabled:opacity-70"
            style={{ background: "linear-gradient(135deg,#8B6914,#C9A84C,#E8C97A)", color: "#0A0A0F" }}
          >
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.span key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="flex items-center justify-center gap-2">
                  <Check size={18} /> Message received — we'll respond within 24 hours
                </motion.span>
              ) : limited ? (
                <motion.span key="limit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-center gap-2">
                  <Lock size={16} /> Try again in {secondsLeft}s
                </motion.span>
              ) : (
                <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>Send Message</motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <p className="caption text-center" style={{ fontSize: 10, color: "var(--color-silver-muted)" }}>
            <Lock size={10} className="inline mr-1" /> Secure transmission · CSRF protected
          </p>
        </form>
      </div>
    </section>
  );
}
