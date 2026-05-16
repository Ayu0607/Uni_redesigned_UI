"use client";
import { useInView } from "@/hooks/useInView";

/* ────────────────────────── MARQUEE STRIP ── */
export function MarqueeStrip() {
  const items = [
    "UGC Approved University","60+ Programs","NEP 2020 Compliant",
    "Industry-Ready Curriculum","Global Collaborations","Tech-Driven Campus",
    "Full-Pay OJT","ASIA Charitable Trust","Since 1965","17 Colleges & 3 Schools",
  ];
  const doubled = [...items, ...items];
  return (
    <div className="py-3.5 border-y border-gold-500/15 bg-ink-900 overflow-hidden">
      <div style={{ display:"inline-flex", whiteSpace:"nowrap", animation:"marquee 32s linear infinite" }}>
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-5 mx-5">
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase text-white/48">{item}</span>
            <span className="text-gold-500 text-sm">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ────────────────────────── ABOUT ── */
export function About() {
  const { ref, inView } = useInView();
  const pillars = [
    { icon: "🎓", title: "Academic Excellence", desc: "UGC-approved programs designed for the demands of tomorrow's industries and global economy." },
    { icon: "🏭", title: "Industry Integration", desc: "Real-world experience through full-pay on-the-job training and embedded capstone projects." },
    { icon: "🌐", title: "Global Mindset", desc: "Collaboration with foreign universities for curriculum design, delivery, and student exchange." },
    { icon: "💡", title: "Innovation Focus", desc: "R&D incubation, IIoT lab, and emerging technologies at the core of every program." },
  ];
  return (
    <section id="about" className="section bg-ink-900 relative" ref={ref as any}>
      <div className="absolute inset-0 radial-gold opacity-40" />
      <div className="container relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-16 items-end mb-16">
          <div>
            <div className={`label block mb-3 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>About JG University</div>
            <h2 className={`section-heading text-white transition-all duration-700 delay-100 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
              Knowledge Beyond <em className="gold-text not-italic">Books</em>
            </h2>
          </div>
          <div className={`transition-all duration-700 delay-200 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            <p className="text-white/48 leading-relaxed mb-4">JG University is a New Age Tech-Driven University sponsored by the ASIA Charitable Trust — which has been shaping education since 1965, running 17 colleges and 3 schools across Gujarat.</p>
            <p className="text-white/48 leading-relaxed">Our pedagogy is designed to match everyday industry challenges while bringing out the academic brilliance of every knowledge seeker — nurturing global change leaders with the right skills and values.</p>
          </div>
        </div>
        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {pillars.map((p, i) => (
            <div key={p.title} className={`program-card p-6 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`} style={{ transitionDelay: `${i*100+300}ms` }}>
              <div className="text-4xl mb-4">{p.icon}</div>
              <h3 className="font-display font-bold text-white text-xl mb-2">{p.title}</h3>
              <p className="text-white/38 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
        {/* Quote */}
        <div className={`border-l-2 border-gold-500 pl-8 py-2 transition-all duration-700 delay-500 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
          <p className="font-display text-2xl md:text-3xl text-white/78 italic leading-relaxed">
            "Excellence is a matter of choice. If we choose to be excellent, we will be for sure."
          </p>
          <div className="mt-4 font-mono text-gold-400 text-xs tracking-wide">— M.P. Chandran, President, JG University</div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── STATS BAR ── */
export function StatsBar() {
  const { ref, inView } = useInView(0.4);
  const stats = [
    { value: "17+", label: "Colleges" },
    { value: "60+", label: "Programs" },
    { value: "15K+", label: "Alumni Network" },
    { value: "3", label: "Schools Managed" },
    { value: "60+", label: "Years Legacy" },
  ];
  return (
    <div className="py-14 border-y border-gold-500/15 bg-ink-900 relative" ref={ref as any}>
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(212,150,15,.05) 0%,transparent 50%,rgba(59,130,246,.04) 100%)" }} />
      <div className="container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {stats.map((s, i) => (
            <div key={s.label} className={`text-center transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`} style={{ transitionDelay: `${i*100}ms` }}>
              <div className="stat-number text-4xl md:text-5xl mb-1">{s.value}</div>
              <div className="font-mono text-[11px] tracking-widest uppercase text-white/35">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────── STRENGTHS ── */
export function Strengths() {
  const { ref, inView } = useInView();
  const strengths = [
    { num:"01", title:"Interdisciplinary Approach", desc:"Students from diverse backgrounds connect, ideate, and solve problems using different conceptual frameworks." },
    { num:"02", title:"Immersive & Experiential Learning", desc:"Real-world project exposure to develop genuine, industry-ready hands-on expertise beyond the classroom." },
    { num:"03", title:"Whole Brain Learning Pedagogy", desc:"A pedagogy that empowers learners to acquire future-proof technical skills while moulding creative thinkers." },
    { num:"04", title:"Faculty from Academia & Industry", desc:"Taught by dynamic scholars with vast academic credentials and real-world professional experience." },
    { num:"05", title:"Full-Pay On-The-Job Training", desc:"Get paid while you learn — cross-cultural, cross-sectoral internship opportunities embedded in the curriculum." },
    { num:"06", title:"Course-Embedded Capstone Projects", desc:"Industry-aligned projects woven into each course so students graduate with a real-world portfolio." },
  ];
  const features = [
    "National Education Policy (NEP) 2020 & UGC Compliant",
    "Faculty with Industry & Academic Expertise",
    "Collaboration with Foreign Universities",
    "Hands-on Experience using Industry Use-Cases",
    "Full-Pay On-The-Job Training",
    "Course-Embedded Capstone Projects",
    "24×7 Accessibility of Campus Facilities",
    "Wi-Fi Enabled, IIoT Lab & Tech Library",
  ];
  return (
    <section id="strengths" className="section bg-ink-900 relative" ref={ref as any}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full radial-gold opacity-25" />
      <div className="container relative z-10">
        <div className="mb-16">
          <div className={`label block mb-3 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>Why Choose JG University</div>
          <h2 className={`section-heading text-white max-w-lg transition-all duration-700 delay-100 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            Our <em className="gold-text not-italic">Strengths</em> Set Us Apart
          </h2>
        </div>
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left strengths */}
          <div className="space-y-0">
            {strengths.map((s, i) => (
              <div key={s.num} className={`flex gap-5 py-5 border-b border-white/5 group cursor-default transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`} style={{ transitionDelay:`${i*80+200}ms` }}>
                <div className="flex-shrink-0 w-11 h-11 border border-gold-500/25 flex items-center justify-center group-hover:border-gold-500 group-hover:bg-gold-500/8 transition-all duration-300">
                  <span className="font-mono text-[11px] text-gold-500/50 group-hover:text-gold-400 transition-colors">{s.num}</span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-xl mb-1.5 group-hover:text-gold-100 transition-colors">{s.title}</h3>
                  <p className="text-white/38 text-sm leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          {/* Right */}
          <div className="space-y-5">
            <div className={`p-8 border border-gold-500/18 bg-gold-500/025 transition-all duration-700 delay-300 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
              <h3 className="font-display font-bold text-white text-2xl mb-6">Salient Features</h3>
              <ul className="space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-[18px] h-[18px] mt-0.5 border border-gold-500/40 bg-gold-500/8 flex items-center justify-center">
                      <svg className="w-2.5 h-2.5 text-gold-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </span>
                    <span className="text-white/55 text-sm leading-relaxed">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`p-6 bg-white/2 border border-white/6 transition-all duration-700 delay-400 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
              <div className="label text-[10px] mb-3">Industry Partners</div>
              <div className="flex flex-wrap gap-2 mt-2">
                {["IBM","ISRO","SAC","TCS","Cognizant","ICICI Bank","Godrej","Viacom 18"].map((p) => (
                  <span key={p} className="px-3 py-1.5 font-mono text-[11px] text-white/45 border border-white/10 hover:border-gold-500/30 hover:text-white/65 transition-all cursor-default">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── LEADERS ── */
export function Leaders() {
  const { ref, inView } = useInView();
  const leaders = [
    { initials:"MC", name:"M.P. Chandran", role:"President, JG University", quote:"Excellence is a matter of choice. If we choose to be excellent, we will be for sure.", details:["30+ years senior & board-level leadership","Chairman, ASIA Charitable Trust","Education Task Force, Gujarat Chamber"] },
    { initials:"AD", name:"Dr. CA Achyut Dani", role:"Director-General & Provost", quote:"We stand by knowledge beyond books and provide students real-life experience with industry-relevant curriculum.", details:["21+ years in academics & industry","Bharat Jyoti Award (National) recipient","Fellow, ICAI Committee for Education"] },
  ];
  return (
    <section id="leaders" className="section bg-ink-950 relative" ref={ref as any}>
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-35" />
      <div className="container relative z-10">
        <div className="text-center mb-14">
          <div className={`label block mb-3 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>Our Leadership</div>
          <h2 className={`section-heading text-white transition-all duration-700 delay-100 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            Guided by <em className="gold-text not-italic">Visionaries</em>
          </h2>
        </div>
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {leaders.map((l, i) => (
            <div key={l.name} className={`program-card p-8 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`} style={{ transitionDelay:`${i*150+200}ms` }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 flex-shrink-0 bg-gold-500/10 border border-gold-500/40 flex items-center justify-center font-display text-2xl font-bold text-gold-400">{l.initials}</div>
                <div>
                  <div className="font-display font-bold text-white text-xl">{l.name}</div>
                  <div className="font-mono text-gold-400 text-[11px] tracking-wide mt-0.5">{l.role}</div>
                </div>
              </div>
              <blockquote className="text-white/55 italic text-sm leading-relaxed mb-5 border-l border-gold-500/40 pl-4">"{l.quote}"</blockquote>
              <div className="border-t border-white/5 pt-4 space-y-2">
                {l.details.map((d) => (
                  <div key={d} className="flex items-center gap-2 text-xs text-white/35">
                    <span className="text-gold-500 text-[10px]">◆</span>{d}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── CAMPUS ── */
export function Campus() {
  const { ref, inView } = useInView();
  const cells = [
    { emoji:"🏫", label:"Academic Block", color:"rgba(212,150,15,.22)" },
    { emoji:"💡", label:"Innovation Center", color:"rgba(59,130,246,.18)" },
    { emoji:"🔬", label:"Research Labs", color:"rgba(139,92,246,.18)" },
    { emoji:"📖", label:"Digital Library", color:"rgba(20,184,166,.18)" },
    { emoji:"🤝", label:"Student Hub", color:"rgba(249,115,22,.18)" },
    { emoji:"🏆", label:"Sports Arena", color:"rgba(34,197,94,.18)" },
  ];
  const facilities = [
    { icon:"🔬", name:"IIoT Lab", desc:"Industrial Internet of Things" },
    { icon:"🚀", name:"R&D + Incubation", desc:"Startup & Research Hub" },
    { icon:"📚", name:"Tech-Enabled Library", desc:"Digital Resource Center" },
    { icon:"📡", name:"Wi-Fi Campus", desc:"Fully Connected 24×7" },
    { icon:"🎭", name:"Cultural Hub", desc:"Events & Student Activities" },
    { icon:"🏋️", name:"Sports Complex", desc:"Modern Athletic Facilities" },
  ];
  return (
    <section id="campus" className="section bg-ink-950 relative" ref={ref as any}>
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-40" />
      <div className="container relative z-10">
        <div className="text-center mb-14">
          <div className={`label block mb-3 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>Campus Life</div>
          <h2 className={`section-heading text-white transition-all duration-700 delay-100 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            A Campus Built for <em className="gold-text not-italic">Discovery</em>
          </h2>
          <p className={`text-white/40 max-w-xl mx-auto mt-4 transition-all duration-700 delay-200 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            State-of-the-art infrastructure designed to inspire curiosity, collaboration, and creative thinking.
          </p>
        </div>
        {/* Visual grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-10">
          {cells.map((c, i) => (
            <div key={c.label} className={`relative overflow-hidden border border-white/6 group cursor-default flex flex-col items-center justify-center gap-3 transition-all duration-700 hover:border-gold-500/30 hover:scale-[1.01] ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}
              style={{ minHeight:160, transitionDelay:`${i*70+300}ms` }}>
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" style={{ background:`linear-gradient(135deg,${c.color},rgba(13,13,26,.92))` }} />
              <div className="absolute inset-0 diagonal-lines opacity-40" />
              <span className="relative z-10 text-5xl filter drop-shadow-lg">{c.emoji}</span>
              <span className="relative z-10 text-white/65 font-medium text-sm">{c.label}</span>
            </div>
          ))}
        </div>
        {/* Facilities */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {facilities.map((f, i) => (
            <div key={f.name} className={`flex items-center gap-4 p-5 glass-card gold-border hover:border-gold-500/40 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`} style={{ transitionDelay:`${i*70+500}ms` }}>
              <span className="text-3xl">{f.icon}</span>
              <div>
                <div className="font-display font-bold text-white">{f.name}</div>
                <div className="text-white/38 text-xs mt-0.5">{f.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────── CTA ── */
export function CTA() {
  const { ref, inView } = useInView();
  return (
    <section id="cta" className="section bg-ink-900 relative overflow-hidden" ref={ref as any}>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
      <div className="absolute inset-0 diagonal-lines opacity-40" />
      {/* Year watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-black text-white/[0.025] pointer-events-none select-none whitespace-nowrap" style={{ fontSize:"clamp(5rem,18vw,16rem)", lineHeight:1 }}>2026</div>

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <div className={`label block mb-5 transition-all duration-700 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>Admissions Open</div>
          <h2 className={`section-heading text-white mb-5 transition-all duration-700 delay-100 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            Begin Your Journey at<br /><em className="gold-text not-italic">JG University</em>
          </h2>
          <p className={`text-white/40 text-lg max-w-2xl mx-auto mb-12 leading-relaxed transition-all duration-700 delay-200 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            Join thousands of students building futures that matter. Apply for the 2026–27 academic year and step into a world of knowledge, innovation, and growth.
          </p>
          <div className={`flex flex-col sm:flex-row gap-4 justify-center mb-14 transition-all duration-700 delay-300 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            <a href="https://jguni.in/admission-open.html" target="_blank" rel="noopener noreferrer" className="btn-primary text-base py-5 px-10">
              Apply for Admission
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
            <a href="#programs" className="btn-outline text-base py-5 px-10">Explore Programs</a>
          </div>
          <div className={`flex flex-col sm:flex-row gap-8 justify-center items-center transition-all duration-700 delay-400 ${inView?"opacity-100 translate-y-0":"opacity-0 translate-y-8"}`}>
            {[
              { icon:"M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z", text:"Ahmedabad, Gujarat, India" },
              { icon:"M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9", text:"jguni.in", href:"https://jguni.in" },
              { icon:"M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", text:"UGC Approved" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2.5 text-white/38 text-sm">
                <svg className="w-5 h-5 text-gold-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon}/></svg>
                {item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:text-gold-400 transition-colors">{item.text}</a> : item.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
