interface Props {
  onSelect: (text: string) => void;
}

const SAMPLES = [
  'Who is Jesus?',
  'I feel anxious, can you pray with me?',
  'What does the Bible say about peace?',
  'How can I trust God today?',
];

export default function SampleChips({ onSelect }: Props) {
  return (
    <div className="mt-5 pt-5 border-t border-white/[0.06]">
      <p className="text-[10px] uppercase tracking-[0.2em] text-slate-600 mb-3 font-medium text-center">
        Try a sample
      </p>
      <div className="flex flex-wrap gap-2 justify-center">
        {SAMPLES.map((s) => (
          <button
            key={s}
            onClick={() => onSelect(s)}
            className="px-3.5 py-1.5 rounded-full text-xs border border-white/[0.08] bg-white/[0.03]
              text-slate-400 hover:border-sky-500/30 hover:bg-sky-500/[0.08] hover:text-sky-300
              transition-all duration-200 active:scale-95"
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
