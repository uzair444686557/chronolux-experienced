import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { Navbar } from "@/components/chronolux/Navbar";
import { CustomCursor } from "@/components/chronolux/CustomCursor";
import { Hero } from "@/components/chronolux/Hero";
import { Collection } from "@/components/chronolux/Collection";
import { Stats } from "@/components/chronolux/Stats";
import { About } from "@/components/chronolux/About";
import { Services } from "@/components/chronolux/Services";
import { Testimonials } from "@/components/chronolux/Testimonials";
import { ContactForm } from "@/components/chronolux/ContactForm";
import { Footer } from "@/components/chronolux/Footer";
import { useLenisGsap } from "@/hooks/useLenisGsap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ChronoLux — Time, Elevated." },
      { name: "description", content: "Premium vintage watch boutique. Handpicked Seiko and Omega timepieces, authenticated and restored since 1987." },
      { property: "og:title", content: "ChronoLux — Time, Elevated." },
      { property: "og:description", content: "Handpicked vintage Seiko and Omega timepieces for the discerning collector." },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  useLenisGsap();

  useEffect(() => {
    console.warn(
      "%c⚠ ChronoLux Security: This console is for developers only. Do not paste code here.",
      "color: #C9A84C; font-size: 16px; font-weight: bold;"
    );
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#0A0A0F", color: "#E8E8F0" }}>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <Collection />
        <Stats />
        <About />
        <Services />
        <Testimonials />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
