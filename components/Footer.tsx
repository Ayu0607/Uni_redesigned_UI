export default function Footer() {
  const programs = ["MBA & Management", "BBA", "B.Tech & Engineering", "B.Com & Commerce", "BCA & MCA", "LL.B. & Law", "Ph.D Programs", "Certificate Courses"];
  const schools = ["School of Management", "School of Commerce", "School of Computing", "School of Engineering", "School of Law", "School of Science"];
  const quickLinks = ["About Us", "Why JGU", "Leadership", "Alumni", "Campus Life", "Admissions"];

  return (
    <footer className="relative overflow-hidden border-t border-white/5">
      <div className="absolute inset-0 bg-ink-950" />
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />

      <div className="container relative z-10">
        {/* Main */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pt-20 pb-12">
          {/* Brand */}
          <div>
            <a href="#hero" className="flex items-center gap-3 group mb-6">
              <div className="w-9 h-9 relative flex-shrink-0">
                <div className="absolute inset-0 border-2 border-gold-500 rotate-45 group-hover:rotate-90 transition-transform duration-500" />
                <div className="absolute inset-[7px] bg-gold-500 rotate-45" />
                <span className="absolute inset-0 flex items-center justify-center font-display font-black text-ink-950 text-xs z-10">JG</span>
              </div>
              <div>
                <p className="font-display font-bold text-white text-base leading-none">JG University</p>
                <p className="font-mono text-gold-500 text-[10px] tracking-widest uppercase">Ahmedabad</p>
              </div>
            </a>
            <p className="text-white/32 text-sm leading-relaxed mb-6">
              A New Age Tech-Driven University empowering students to shape their future with knowledge, skills, and values since 1965.
            </p>
            <div className="flex gap-2">
              {["f", "in", "yt", "ig"].map((s) => (
                <a key={s} href="https://jguni.in" target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 border border-white/10 flex items-center justify-center font-mono text-xs text-white/35 hover:border-gold-500/40 hover:text-gold-400 transition-all duration-200">
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h4 className="font-mono text-[11px] text-gold-400 tracking-widest uppercase mb-5">Programs</h4>
            <ul className="space-y-2">
              {programs.map((p) => (
                <li key={p}>
                  <a href="#programs" className="flex items-center gap-2 text-white/38 text-sm hover:text-white/65 transition-colors">
                    <span className="text-gold-500/40 text-xs">›</span>{p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Schools */}
          <div>
            <h4 className="font-mono text-[11px] text-gold-400 tracking-widest uppercase mb-5">Schools</h4>
            <ul className="space-y-2">
              {schools.map((s) => (
                <li key={s}>
                  <a href="#programs" className="flex items-center gap-2 text-white/38 text-sm hover:text-white/65 transition-colors">
                    <span className="text-gold-500/40 text-xs">›</span>{s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter + links */}
          <div>
            <h4 className="font-mono text-[11px] text-gold-400 tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="space-y-2 mb-6">
              {quickLinks.map((l) => (
                <li key={l}>
                  <a href="#" className="flex items-center gap-2 text-white/38 text-sm hover:text-white/65 transition-colors">
                    <span className="text-gold-500/40 text-xs">›</span>{l}
                  </a>
                </li>
              ))}
            </ul>
            <h4 className="font-mono text-[11px] text-gold-400 tracking-widest uppercase mb-3">Stay Updated</h4>
            <div className="flex">
              <input type="email" placeholder="your@email.com"
                className="flex-1 bg-white/5 border border-white/10 border-r-0 px-3 py-2 text-sm text-white placeholder-white/22 outline-none focus:border-gold-500/40 transition-colors" />
              <button className="bg-gold-500 text-ink-950 px-4 py-2 text-sm font-bold hover:bg-gold-400 transition-colors">→</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-white/22 text-[11px]">© 2026 JG University. All rights reserved. Sponsored by ASIA Charitable Trust.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Grievances"].map((l) => (
              <a key={l} href="#" className="font-mono text-white/22 text-[11px] hover:text-white/45 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
