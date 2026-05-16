"use client";
import { useState } from "react";
import { useInView } from "@/hooks/useInView";

const PROGRAMS: Record<string, { name: string; duration: string; icon: string; school: string }[]> = {
  ug: [
    { name: "BBA", duration: "3 Yrs · 6 Sem", icon: "📊", school: "School of Management" },
    { name: "BBA (Hons)", duration: "4 Yrs · 8 Sem", icon: "📊", school: "School of Management" },
    { name: "B.Com (Hons)", duration: "4 Yrs · 8 Sem", icon: "💰", school: "School of Commerce" },
    { name: "B.Com with ACCA", duration: "4 Yrs · 8 Sem", icon: "🌍", school: "School of Commerce" },
    { name: "BCA", duration: "3 Yrs · 6 Sem", icon: "💻", school: "School of Computing" },
    { name: "B.Tech CSE", duration: "4 Yrs · 8 Sem", icon: "⚙️", school: "School of Engineering" },
    { name: "B.Tech AI & ML", duration: "4 Yrs · 8 Sem", icon: "🤖", school: "School of Engineering" },
    { name: "B.Tech Data Science", duration: "4 Yrs · 8 Sem", icon: "📈", school: "School of Engineering" },
    { name: "LL.B.", duration: "3 Yrs · 6 Sem", icon: "⚖️", school: "School of Law" },
    { name: "iMBA", duration: "5 Yrs · 10 Sem", icon: "🎯", school: "School of Management" },
    { name: "B.Sc Forensic Science", duration: "3–5 Years", icon: "🔬", school: "School of Science" },
    { name: "B.Sc Quantum Computing", duration: "3–5 Years", icon: "⚛️", school: "School of Science" },
  ],
  pg: [
    { name: "MBA", duration: "2 Yrs · 4 Sem", icon: "🏛️", school: "School of Management" },
    { name: "M.Com (Hons)", duration: "2 Yrs · 4 Sem", icon: "📋", school: "School of Commerce" },
    { name: "MCA", duration: "2 Yrs · 4 Sem", icon: "💻", school: "School of Computing" },
    { name: "MCA — AI & Full Stack", duration: "2 Yrs · 4 Sem", icon: "🤖", school: "School of Computing" },
    { name: "M.Sc Cyber Security", duration: "2 Yrs · 4 Sem", icon: "🔐", school: "School of Science" },
    { name: "M.Sc Forensic Science", duration: "2 Yrs · 4 Sem", icon: "🔬", school: "School of Science" },
    { name: "Masters Int'l Trade", duration: "2 Yrs · 4 Sem", icon: "🌐", school: "School of Commerce" },
    { name: "LL.M.", duration: "2 Yrs · 4 Sem", icon: "⚖️", school: "School of Law" },
  ],
  doc: [
    { name: "Ph.D — Commerce", duration: "Flexible", icon: "🎓", school: "School of Commerce" },
    { name: "Ph.D — Management", duration: "Flexible", icon: "🏛️", school: "School of Management" },
    { name: "Ph.D — Computing", duration: "Flexible", icon: "💻", school: "School of Computing" },
    { name: "Ph.D — Law", duration: "Flexible", icon: "⚖️", school: "School of Law" },
    { name: "Ph.D — Interdisciplinary", duration: "Flexible", icon: "🔭", school: "Various Schools" },
  ],
  cert: [
    { name: "Data Science & AI-ML", duration: "Short-term", icon: "🤖", school: "Professional Dev." },
    { name: "Blockchain", duration: "Short-term", icon: "⛓️", school: "Professional Dev." },
    { name: "Digital Marketing", duration: "Short-term", icon: "📱", school: "Professional Dev." },
    { name: "Cyber Security", duration: "Short-term", icon: "🔐", school: "Professional Dev." },
    { name: "Full Stack Architect", duration: "Short-term", icon: "🏗️", school: "Professional Dev." },
    { name: "Industrial IoT", duration: "Short-term", icon: "🔧", school: "Professional Dev." },
    { name: "Metaverse", duration: "Short-term", icon: "🌐", school: "Professional Dev." },
    { name: "Azure DevOps", duration: "Short-term", icon: "☁️", school: "Professional Dev." },
  ],
};

const TABS = [
  { id: "ug", label: "Undergraduate" },
  { id: "pg", label: "Postgraduate" },
  { id: "doc", label: "Doctoral" },
  { id: "cert", label: "Certificate" },
];

export default function Programs() {
  const [activeTab, setActiveTab] = useState("ug");
  const { ref, inView } = useInView();

  return (
    <section id="programs" className="section bg-ink-950 relative" ref={ref}>
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-50" />
      <div className="absolute left-0 top-0 w-1/3 h-full radial-blue" />

      <div className="container relative z-10">
        <div className="text-center mb-14">
          <div className={`label block mb-3 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>Academic Programmes</div>
          <h2 className={`section-heading text-white mb-4 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Build Your <em className="gold-text not-italic">Future</em>
          </h2>
          <p className={`text-white/40 max-w-xl mx-auto transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            UGC-approved, NEP 2020 compliant programs designed for tomorrow's global economy.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`tab-btn ${activeTab === t.id ? "tab-active" : ""}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {PROGRAMS[activeTab]?.map((p, i) => (
            <div
              key={p.name}
              className="program-card p-5"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl leading-none flex-shrink-0 mt-0.5">{p.icon}</span>
                <div>
                  <div className="font-display font-bold text-white text-lg leading-tight">{p.name}</div>
                  <div className="font-mono text-gold-500/70 text-[10px] mt-0.5 tracking-wide">{p.duration}</div>
                </div>
              </div>
              <div className="text-white/28 text-xs border-t border-white/5 pt-3 font-mono">{p.school}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a href="#cta" className="btn-outline">
            View All Programs
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
