import { BookOpen } from 'lucide-react';

export default function VerseCard() {
  return (
    <div className="animate-fade-in-up px-5 pb-8 max-w-xl mx-auto w-full" style={{ animationDelay: '0.45s' }}>
      <div className="relative rounded-2xl overflow-hidden glass shadow-2xl">
        {/* Animated rainbow top border */}
        <div className="rainbow-line-animated" />

        {/* Subtle inner glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl"
          style={{
            background:
              'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(14,165,233,0.06) 0%, transparent 70%)',
          }}
        />

        <div className="relative px-7 py-8 text-center">
          <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-sky-400/80 font-semibold mb-5">
            <BookOpen className="w-3 h-3" />
            Daily Verse
          </div>

          <blockquote>
            <p className="text-slate-200 text-base sm:text-lg leading-relaxed font-light italic mb-5">
              "I tell you the truth, anyone who believes has eternal life.
              Yes, I am the bread of life."
            </p>
            <footer className="text-xs tracking-[0.22em] uppercase text-sky-400 font-semibold">
              John 6:47–48
            </footer>
          </blockquote>
        </div>

        {/* Rainbow bottom border */}
        <div className="rainbow-line" />
      </div>
    </div>
  );
}
