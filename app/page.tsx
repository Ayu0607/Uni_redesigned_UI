"use client";
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Programs from "@/components/Programs";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import { MarqueeStrip, About, StatsBar, Strengths, Leaders, Campus, CTA } from "@/components/Sections";

function CursorGlow() {
  useEffect(() => {
    const el = document.createElement("div");
    el.id = "cursor-glow";
    el.style.cssText = "position:fixed;pointer-events:none;z-index:0;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(212,150,15,.055) 0%,transparent 65%);transform:translate(-50%,-50%);display:none;";
    document.body.appendChild(el);
    const onMove = (e) => { el.style.left = e.clientX + "px"; el.style.top = e.clientY + "px"; };
    const mq = window.matchMedia("(min-width:1024px)");
    const toggle = (m) => { el.style.display = m.matches ? "block" : "none"; };
    toggle(mq); mq.addEventListener("change", toggle);
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => { window.removeEventListener("mousemove", onMove); mq.removeEventListener("change", toggle); el.remove(); };
  }, []);
  return null;
}

export default function Home() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <Hero />
      <MarqueeStrip />
      <About />
      <Programs />
      <StatsBar />
      <Strengths />
      <Leaders />
      <Testimonials />
      <Campus />
      <CTA />
      <Footer />
    </>
  );
}
