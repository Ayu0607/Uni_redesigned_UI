"use client";
import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

const TESTIS = [
  { initials: "JG", name: "Jigardan Gadhvi", role: "Celebrity Singer", prog: "Alumni", quote: "As a celebrity singer today, I owe a great deal to JG for shaping me. The faculty served as mentors who supported and guided us at every step. At JG, we were given a nurturing environment where we could explore our passions freely." },
  { initials: "YJ", name: "Yatendra Sinh Joddha", role: "Technical Lead, TCS", prog: "BCA Graduate", quote: "My education at JG has played a pivotal role in shaping my career. The BCA program provided a strong foundation in IT, and the focus on training gave me the opportunity to apply knowledge in real-world scenarios." },
  { initials: "KS", name: "Krishna Soni", role: "Assistant Manager, ICICI Bank", prog: "BBA Graduate", quote: "The Management programme offers cutting-edge course design, top-notch industry teachers, and hands-on experience projects. I was encouraged to uncover skills I had no idea I possessed throughout the academic sessions." },
  { initials: "PR", name: "Parth Raval", role: "Creative Producer, Viacom 18", prog: "Alumni", quote: "My education at JG has been instrumental in shaping my career as a media professional. The comprehensive academic program and exceptional faculty provided me with solid grounding in my chosen field." },
  { initials: "SD", name: "Stavan Doshi", role: "Owner, The Golden Time", prog: "B.Com Graduate", quote: "I owe my success as a business owner to the education and experiences I gained at JG. The university's strong emphasis on entrepreneurship and innovation inspired me to pursue my dream." },
  { initials: "AG", name: "Aayushi Gor", role: "HR Trainer, Godrej & Boyce", prog: "BBA Graduate", quote: "My time at JG has enriched my life in many ways. The faculty challenged us to think critically, communicate effectively, and work collaboratively — skills that have been invaluable in my career." },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [fading, setFading] = useState(false);
  const { ref, inView } = useInView();

  const changeTo = (i: number) => {
    if (i === active) return;
    setFading(true);
    setTimeout(() => { setActive(i); setFading(false); }, 220);
  };

  useEffect(() => {
    const t = setInterval(() => changeTo((active + 1) % TESTIS.length), 5500);
    return () => clearInterval(t);
  }, [active]);

  const t = TESTIS[active];

  return (
    <section id="testimonials" className="section bg-ink-900 relative" ref={ref as any}>
      <div className="absolute bottom-0 right-0 w-2/3 h-full radial-gold opacity-20" />

      <div className="container relative z-10">
        <div className="text-center mb-14">
          <div className={`label block mb-3 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>Alumni Voices</div>
          <h2 className={`section-heading text-white transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            Stories of <em className="gold-text not-italic">Success</em>
          </h2>
        </div>

        {/* Featured */}
        <div
          className={`relative max-w-3xl mx-auto mb-8 p-8 md:p-10 glass-card transition-all duration-300 ${fading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
          style={{ border: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div className="absolute top-5 right-6 font-display text-[8rem] leading-none text-gold-500/6 pointer-events-none select-none">"</div>
          <p className="font-display text-xl md:text-2xl italic text-white/78 leading-relaxed mb-8 relative z-10">
            "{t.quote}"
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-500/15 border border-gold-500/40 flex items-center justify-center flex-shrink-0 font-display font-bold text-gold-400">
              {t.initials}
            </div>
            <div>
              <div className="font-display font-bold text-white text-lg">{t.name}</div>
              <div className="text-white/38 text-sm">{t.role}</div>
              <div className="font-mono text-gold-500/60 text-[10px] mt-0.5 tracking-wide">{t.prog}</div>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mb-12">
          {TESTIS.map((_, i) => (
            <button
              key={i}
              onClick={() => changeTo(i)}
              className={`h-2 transition-all duration-350 border-none cursor-pointer ${i === active ? "w-8 bg-gold-500" : "w-2 bg-white/20 hover:bg-white/40"}`}
            />
          ))}
        </div>

        {/* Mini grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {TESTIS.map((tst, i) => (
            <button
              key={tst.name}
              onClick={() => changeTo(i)}
              className={`text-left p-5 transition-all duration-300 ${
                i === active
                  ? "border border-gold-500/35 bg-gold-500/04"
                  : "border border-white/6 bg-white/2 hover:border-gold-500/20 hover:bg-gold-500/02"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-8 h-8 flex-shrink-0 flex items-center justify-center font-mono text-xs font-bold transition-all ${i === active ? "bg-gold-500 text-ink-950" : "bg-white/5 border border-white/10 text-gold-400"}`}>
                  {tst.initials}
                </div>
                <div>
                  <div className="font-semibold text-white text-sm leading-tight">{tst.name}</div>
                  <div className="text-white/32 text-xs">{tst.role.split(",")[0]}</div>
                </div>
              </div>
              <p className="text-white/30 text-xs line-clamp-2 leading-relaxed">{tst.quote}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
