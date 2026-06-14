import { useRef, type KeyboardEvent } from 'react';
import { Search, Brain, Sparkles } from 'lucide-react';
import SampleChips from './SampleChips';

interface Props {
  value: string;
  onChange: (v: string) => void;
  onAsk: () => void;
  onReason: () => void;
  isAskLoading: boolean;
  isReasonLoading: boolean;
  hasHistory: boolean;
}

export default function ChatInput({
  value,
  onChange,
  onAsk,
  onReason,
  isAskLoading,
  isReasonLoading,
  hasHistory,
}: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const isBusy = isAskLoading || isReasonLoading;

  function handleKey(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isBusy && value.trim()) onAsk();
    }
  }

  function handleSample(text: string) {
    onChange(text);
    textareaRef.current?.focus();
  }

  return (
    <div className="w-full px-4 pb-5 pt-2 max-w-2xl mx-auto">
      <div
        className="relative rounded-2xl overflow-hidden shadow-2xl"
        style={{
          background: 'rgba(2, 10, 28, 0.88)',
          backdropFilter: 'blur(32px)',
          WebkitBackdropFilter: 'blur(32px)',
          border: '1px solid rgba(255,255,255,0.09)',
          boxShadow: '0 0 60px rgba(14,165,233,0.06), 0 25px 60px rgba(0,0,0,0.5)',
        }}
      >
        {/* Animated rainbow top border */}
        <div className="rainbow-line-animated" />

        <div className="px-5 pt-5 pb-4">
          {/* Label */}
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span className="text-xs text-slate-400 font-medium">
              {hasHistory ? 'Continue the conversation' : 'What is on your heart today?'}
            </span>
          </div>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Share a question, a worry, or something you're praying about..."
            rows={hasHistory ? 3 : 4}
            disabled={isBusy}
            className="w-full rounded-xl px-4 py-3.5 text-sm text-slate-200
              placeholder-slate-600 resize-none outline-none
              transition-all duration-250 disabled:opacity-50
              focus:ring-1 focus:ring-sky-500/25"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgba(14,165,233,0.3)';
              e.target.style.background = 'rgba(14,165,233,0.03)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(255,255,255,0.07)';
              e.target.style.background = 'rgba(255,255,255,0.03)';
            }}
          />

          {/* Two action buttons */}
          <div className="flex gap-3 mt-3">
            <ActionButton
              label="Ask FROG.AI"
              loadingLabel="Asking..."
              icon={<Search className="w-3.5 h-3.5" />}
              isLoading={isAskLoading}
              disabled={isBusy || !value.trim()}
              gradient="linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)"
              shadow="rgba(14,165,233,0.28)"
              hoverShadow="rgba(14,165,233,0.45)"
              onClick={onAsk}
            />
            <ActionButton
              label="Reason FROG.AI"
              loadingLabel="Reasoning..."
              icon={<Brain className="w-3.5 h-3.5" />}
              isLoading={isReasonLoading}
              disabled={isBusy || !value.trim()}
              gradient="linear-gradient(135deg, #7c3aed 0%, #db2777 100%)"
              shadow="rgba(124,58,237,0.28)"
              hoverShadow="rgba(124,58,237,0.45)"
              onClick={onReason}
            />
          </div>

          {/* Keyboard hint */}
          <p className="mt-2.5 text-[11px] text-slate-700 text-center hidden sm:block">
            <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-600 font-mono text-[10px]">Enter</kbd>
            {' '}to Ask &nbsp;·&nbsp;{' '}
            <kbd className="px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-600 font-mono text-[10px]">⇧ Enter</kbd>
            {' '}for new line
          </p>

          {!hasHistory && <SampleChips onSelect={handleSample} />}
        </div>
      </div>
    </div>
  );
}

interface ActionButtonProps {
  label: string;
  loadingLabel: string;
  icon: React.ReactNode;
  isLoading: boolean;
  disabled: boolean;
  gradient: string;
  shadow: string;
  hoverShadow: string;
  onClick: () => void;
}

function ActionButton({
  label,
  loadingLabel,
  icon,
  isLoading,
  disabled,
  gradient,
  shadow,
  hoverShadow,
  onClick,
}: ActionButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl
        text-sm font-semibold text-white transition-all duration-200
        disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.97]"
      style={{ background: gradient, boxShadow: `0 4px 20px ${shadow}` }}
      onMouseEnter={(e) => {
        const el = e.currentTarget;
        if (!el.disabled) {
          el.style.boxShadow = `0 4px 28px ${hoverShadow}`;
          el.style.transform = 'translateY(-1px)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `0 4px 20px ${shadow}`;
        e.currentTarget.style.transform = '';
      }}
    >
      {isLoading ? (
        <>
          <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          {loadingLabel}
        </>
      ) : (
        <>
          {icon}
          {label}
        </>
      )}
    </button>
  );
}
