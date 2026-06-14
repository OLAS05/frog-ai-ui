import { BookOpen, AlertCircle, User, Brain, Heart, Search, Sparkles } from 'lucide-react';
import type { ChatMessage as ChatMsg } from '../types';

interface Props {
  message: ChatMsg;
}

export default function ChatMessage({ message }: Props) {
  const isUser = message.role === 'user';

  if (isUser) {
    return (
      <div className="flex justify-end mb-5 animate-fade-in px-4 max-w-2xl mx-auto w-full">
        <div className="flex items-end gap-2.5 max-w-[78%]">
          <div
            className="px-4 py-3 rounded-2xl rounded-br-sm text-sm text-white leading-relaxed shadow-lg"
            style={{
              background: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 60%, #8b5cf6 100%)',
              boxShadow: '0 4px 20px rgba(14,165,233,0.2)',
            }}
          >
            {message.content}
          </div>
          <div
            className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(99,102,241,0.25)', border: '1px solid rgba(99,102,241,0.3)' }}
          >
            <User className="w-3.5 h-3.5 text-indigo-300" />
          </div>
        </div>
      </div>
    );
  }

  if (message.isLoading) {
    const isReasoning = message.loadingAction === 'reason';
    return (
      <div className="flex justify-start mb-5 px-4 max-w-2xl mx-auto w-full">
        <div className="flex items-end gap-2.5">
          <FrogAvatar pulse />
          <div
            className="px-4 py-3.5 rounded-2xl rounded-bl-sm"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-sky-400"
                    style={{ animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite` }}
                  />
                ))}
              </span>
              <span className="text-xs text-slate-500">
                {isReasoning ? 'Reasoning with FROG.AI...' : 'Asking FROG.AI...'}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (message.isError) {
    return (
      <div className="flex justify-start mb-5 animate-fade-in px-4 max-w-2xl mx-auto w-full">
        <div className="flex items-end gap-2.5 max-w-[85%]">
          <FrogAvatar />
          <div
            className="px-4 py-3.5 rounded-2xl rounded-bl-sm"
            style={{
              background: 'rgba(239,68,68,0.07)',
              border: '1px solid rgba(239,68,68,0.2)',
            }}
          >
            <div className="flex items-center gap-2 text-red-400 text-xs mb-1.5 font-medium">
              <AlertCircle className="w-3.5 h-3.5" />
              Connection error
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{message.content}</p>
          </div>
        </div>
      </div>
    );
  }

  const isReason = message.actionType === 'reason';

  return (
    <div className="flex justify-start mb-6 animate-fade-in px-4 max-w-2xl mx-auto w-full">
      <div className="flex items-end gap-2.5 max-w-[90%] sm:max-w-[84%]">
        <FrogAvatar />
        <div className="flex-1 space-y-2.5">
          {/* Action badge */}
          <div className="flex items-center gap-1.5 mb-1">
            {isReason ? (
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider"
                style={{ background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.25)', color: '#a78bfa' }}>
                <Brain className="w-2.5 h-2.5" /> Reason
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wider"
                style={{ background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.22)', color: '#38bdf8' }}>
                <Search className="w-2.5 h-2.5" /> Ask
              </span>
            )}
          </div>

          {/* Primary answer */}
          <div
            className="px-5 py-4 rounded-2xl rounded-bl-sm text-sm text-slate-200 leading-relaxed"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            }}
          >
            <p className="whitespace-pre-wrap">{message.content}</p>
          </div>

          {/* Reasoning section */}
          {message.reasoning && (
            <ResponseSection
              icon={<Brain className="w-3 h-3" />}
              label="Reasoning"
              content={message.reasoning}
              accentColor="rgba(124,58,237,0.5)"
              bgColor="rgba(124,58,237,0.06)"
              borderColor="rgba(124,58,237,0.15)"
              textColor="#a78bfa"
            />
          )}

          {/* Scripture section */}
          {message.scripture && (
            <ResponseSection
              icon={<BookOpen className="w-3 h-3" />}
              label="Scripture"
              content={`"${message.scripture}"`}
              footer={message.reference ? `— ${message.reference}` : undefined}
              accentColor="rgba(14,165,233,0.5)"
              bgColor="rgba(14,165,233,0.06)"
              borderColor="rgba(14,165,233,0.15)"
              textColor="#38bdf8"
              italic
            />
          )}

          {/* Prayer section */}
          {message.prayer && (
            <ResponseSection
              icon={<Heart className="w-3 h-3" />}
              label="Prayer"
              content={message.prayer}
              accentColor="rgba(236,72,153,0.5)"
              bgColor="rgba(236,72,153,0.05)"
              borderColor="rgba(236,72,153,0.15)"
              textColor="#f472b6"
              italic
            />
          )}

          {/* Next Spiritual Step */}
          {message.nextStepTitle && message.nextStepContent && (
            <ResponseSection
              icon={<Sparkles className="w-3 h-3" />}
              label={message.nextStepTitle}
              content={message.nextStepContent}
              accentColor="rgba(59,130,246,0.5)"
              bgColor="rgba(59,130,246,0.05)"
              borderColor="rgba(59,130,246,0.15)"
              textColor="#60a5fa"
            />
          )}

          {/* Sources */}
          {message.sources && message.sources.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pl-1">
              {message.sources.map((s) => (
                <span key={s} className="text-[10px] px-2 py-0.5 rounded-full text-slate-600"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                  {s}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SectionProps {
  icon: React.ReactNode;
  label: string;
  content: string;
  footer?: string;
  accentColor: string;
  bgColor: string;
  borderColor: string;
  textColor: string;
  italic?: boolean;
}

function ResponseSection({
  icon, label, content, footer,
  accentColor, bgColor, borderColor, textColor, italic,
}: SectionProps) {
  return (
    <div
      className="px-4 py-3.5 rounded-xl text-sm"
      style={{
        background: bgColor,
        border: `1px solid ${borderColor}`,
        borderLeft: `3px solid ${accentColor}`,
      }}
    >
      <div className="flex items-center gap-1.5 text-[10px] font-semibold mb-2 uppercase tracking-wider"
        style={{ color: textColor }}>
        {icon}
        {label}
      </div>
      <p className={`text-slate-300 text-xs leading-relaxed whitespace-pre-wrap ${italic ? 'italic' : ''}`}>
        {content}
      </p>
      {footer && (
        <p className="text-xs mt-2 font-semibold tracking-wide" style={{ color: textColor, opacity: 0.8 }}>
          {footer}
        </p>
      )}
    </div>
  );
}

function FrogAvatar({ pulse = false }: { pulse?: boolean }) {
  return (
    <div
      className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white shadow-lg ${pulse ? 'animate-pulse' : ''}`}
      style={{
        background: 'linear-gradient(135deg, #0ea5e9, #7c3aed)',
        boxShadow: '0 0 12px rgba(14,165,233,0.25)',
      }}
    >
      F
    </div>
  );
}
