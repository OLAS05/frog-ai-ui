export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center text-center px-5 pt-14 pb-10">
      {/* Glow behind logo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full animate-glow-pulse"
        style={{
          background:
            'radial-gradient(ellipse, rgba(14,165,233,0.18) 0%, rgba(124,58,237,0.10) 50%, transparent 80%)',
          filter: 'blur(30px)',
        }}
      />

      {/* Mission badge */}
      <div
        className="animate-fade-in relative z-10 inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full glass border border-white/[0.1] text-xs text-slate-400 tracking-wider"
        style={{ animationDelay: '0s' }}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Scripture · Prayer · Christ-centered Guidance
      </div>

      {/* FROG.AI Logotype */}
      <div className="animate-fade-in-up relative z-10" style={{ animationDelay: '0.1s' }}>
        <h1
          className="logo-gradient text-7xl sm:text-8xl font-black tracking-tighter leading-none mb-3 select-none"
          style={{ textShadow: '0 0 80px rgba(14,165,233,0.15)' }}
        >
          FROG.AI
        </h1>
      </div>

      {/* Subtitle */}
      <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <p className="text-slate-300 text-sm sm:text-base font-semibold tracking-[0.25em] uppercase mb-4">
          Fully Rely On God
        </p>
      </div>

      {/* Mission */}
      <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <p className="text-slate-500 text-sm leading-relaxed max-w-xs sm:max-w-sm">
          Helping people fully rely on God through Scripture,&nbsp;prayer, and
          Christ-centered guidance.
        </p>
      </div>

      {/* Decorative separator */}
      <div className="animate-fade-in mt-10 w-24 h-px" style={{ animationDelay: '0.4s', background: 'linear-gradient(90deg, transparent, rgba(14,165,233,0.4), transparent)' }} />
    </section>
  );
}
