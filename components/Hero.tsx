"use client";
import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 80); }, []);

  const stats = [
    { value: "17+", label: "Colleges" },
    { value: "60+", label: "Programs" },
    { value: "15K+", label: "Alumni" },
    { value: "1965", label: "Est. Year" },
  ];

  const nodes = [
    { label: "MBA", style: { top: "2%", left: "50%", transform: "translate(-50%,-50%)" } },
    { label: "BCA", style: { top: "27%", right: "1%", transform: "translate(50%,-50%)" } },
    { label: "B.Tech", style: { bottom: "5%", right: "20%", transform: "translate(50%,50%)" } },
    { label: "B.Com", style: { bottom: "5%", left: "20%", transform: "translate(-50%,50%)" } },
    { label: "MCA", style: { top: "27%", left: "1%", transform: "translate(-50%,-50%)" } },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden bg-ink-950 pt-20 pb-16">
      {/* Grid background */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid" />

      {/* Orbs */}
      <div className="orb absolute top-[10%] -left-[10%] w-[500px] h-[500px] rounded-full" style={{ background: "rgba(212,150,15,.09)", animationDuration: "16s" }} />
      <div className="orb orb-2 absolute bottom-[10%] -right-[8%] w-[400px] h-[400px] rounded-full" style={{ background: "rgba(59,130,246,.06)" }} />
      <div className="orb orb-3 absolute bottom-[30%] left-[40%] w-[250px] h-[250px] rounded-full" style={{ background: "rgba(212,150,15,.05)" }} />

      {/* Decorative rings */}
      <div className="absolute top-20 right-8 opacity-[0.12] pointer-events-none hidden lg:block">
        <div className="relative w-72 h-72">
          <div className="absolute inset-0 border border-gold-500/40 animate-spin-slow" />
          <div className="absolute inset-10 border border-gold-500/30 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "18s" }} />
          <div className="absolute inset-24 bg-gold-500/10 rotate-45" />
        </div>
      </div>
      <div className="absolute bottom-28 left-6 opacity-[0.08] pointer-events-none hidden lg:block">
        <div className="w-40 h-40 border border-gold-500/50 animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "20s" }} />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left */}
          <div>
            <div className={`inline-flex items-center gap-2 gold-border px-4 py-2 mb-8 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse-slow" />
              <span className="font-mono text-gold-400 text-[10px] tracking-[0.16em] uppercase">Admissions Open 2026–27</span>
            </div>

            <h1 className={`section-heading text-white mb-6 transition-all duration-700 delay-100 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              Shaping<br />
              <em className="gold-text not-italic">Tomorrow's</em><br />
              Leaders Today.
            </h1>

            <p className={`text-white/48 text-lg leading-relaxed max-w-lg mb-10 transition-all duration-700 delay-200 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              JG University — A UGC-approved, Tech-Driven institution offering future-ready programs in Management, Commerce, Computing, Engineering, Law &amp; more. Backed by 60 years of excellence.
            </p>

            <div className={`flex flex-wrap gap-4 mb-16 transition-all duration-700 delay-300 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              <a href="#programs" className="btn-primary">
                Explore Programs
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#about" className="btn-outline">Our Story</a>
            </div>

            <div className={`grid grid-cols-4 gap-4 transition-all duration-700 delay-400 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}>
              {stats.map((s) => (
                <div key={s.value} className="text-center">
                  <div className="stat-number text-3xl md:text-4xl">{s.value}</div>
                  <div className="text-white/35 text-[10px] mt-1 font-mono tracking-widest uppercase">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className={`relative hidden lg:block transition-all duration-1000 delay-200 ${loaded ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}`}>
            {/* Float badges */}
            <div className="absolute -top-5 -left-5 z-20 glass-card gold-border px-4 py-3 animate-float">
              <div className="font-mono text-gold-400 text-[10px] tracking-widest uppercase">UGC Approved</div>
              <div className="text-white font-semibold text-sm mt-0.5">Official Recognition</div>
            </div>
            <div className="absolute -bottom-5 -right-5 z-20 glass-card gold-border px-4 py-3" style={{ animation: "float 6s ease-in-out infinite", animationDelay: "-3s" }}>
              <div className="font-mono text-gold-400 text-[10px] tracking-widest uppercase">Est. 1965</div>
              <div className="text-white font-semibold text-sm mt-0.5">Legacy of Excellence</div>
            </div>

            <div className="relative bg-ink-800 border border-white/8 overflow-hidden" style={{ minHeight: 460 }}>
              <div className="absolute inset-0 diagonal-lines" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-[300px] h-[300px]">
                  <div className="absolute inset-0 border border-gold-500/18 rounded-full animate-spin-slow" />
                  <div className="absolute inset-10 border border-gold-500/26 rounded-full animate-spin-slow" style={{ animationDirection: "reverse", animationDuration: "15s" }} />
                  <div className="absolute inset-20 border border-gold-500/35 rounded-full animate-pulse-slow border-dashed" />
                  <div className="absolute inset-[108px] bg-gold-500/8 border border-gold-500/50 rounded-full flex items-center justify-center flex-col animate-glow">
                    <span className="stat-number text-2xl leading-none">JGU</span>
                    <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase mt-1">Ahmedabad</span>
                  </div>
                  {nodes.map((n) => (
                    <div key={n.label} className="absolute w-11 h-11 bg-ink-900 border border-gold-500/40 rounded-full flex items-center justify-center" style={n.style}>
                      <span className="font-mono text-[10px] font-bold text-gold-400">{n.label}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-ink-950 to-transparent">
                <div className="font-display text-xl font-bold text-white">New Age Tech-Driven</div>
                <div className="font-mono text-gold-400 text-xs mt-0.5">University in Ahmedabad, Gujarat</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-float">
        <span className="font-mono text-white/25 text-[9px] tracking-[0.18em] uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold-500/50 to-transparent" />
      </div>
    </section>
  );
}
