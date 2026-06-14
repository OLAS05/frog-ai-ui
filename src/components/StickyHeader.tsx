import { useState, useEffect } from 'react';

export default function StickyHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 20);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#020617]/90 backdrop-blur-2xl border-b border-white/[0.06]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-4xl mx-auto px-5 py-3.5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9, #7c3aed)',
              boxShadow: '0 0 16px rgba(14,165,233,0.3)',
            }}
          >
            F
          </div>
          <div>
            <span className="logo-gradient text-lg font-black tracking-tight leading-none">
              FROG.AI
            </span>
            <p className="text-[10px] text-slate-500 leading-none tracking-widest uppercase mt-0.5">
              Fully Rely On God
            </p>
          </div>
        </div>

        {/* Live badge */}
        <div className="animate-badge-glow flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-cyan-500/20 text-[11px] text-cyan-400 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          AI Online
        </div>
      </div>

      {/* Rainbow bottom line — only visible when scrolled */}
      <div
        className={`rainbow-line-animated transition-opacity duration-500 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </header>
  );
}
