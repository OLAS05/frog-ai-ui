import { useState, useRef, useEffect } from 'react';
import type { ChatMessage, ActionType } from './types';
import { askFrog, reasonFrog } from './services/frogApi';
import BackgroundFX from './components/BackgroundFX';
import FloatingHearts from './components/FloatingHearts';
import StickyHeader from './components/StickyHeader';
import HeroSection from './components/HeroSection';
import VerseCard from './components/VerseCard';
import ChatInput from './components/ChatInput';
import ChatMessageItem from './components/ChatMessage';

let messageIdCounter = 0;
function nextId() {
  return `msg-${++messageIdCounter}`;
}

export default function App() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isAskLoading, setIsAskLoading] = useState(false);
  const [isReasonLoading, setIsReasonLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const hasHistory = messages.length > 0;

  useEffect(() => {
    if (hasHistory) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, hasHistory]);

  async function submitMessage(action: ActionType) {
    const trimmed = input.trim();
    if (!trimmed || isAskLoading || isReasonLoading) return;

    const userMsg: ChatMessage = {
      id: nextId(),
      role: 'user',
      content: trimmed,
      actionType: action,
      timestamp: new Date(),
    };

    const loadingMsg: ChatMessage = {
      id: nextId(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      isLoading: true,
      loadingAction: action,
    };

    setMessages((prev) => [...prev, userMsg, loadingMsg]);
    setInput('');

    const setLoading = action === 'ask' ? setIsAskLoading : setIsReasonLoading;
    setLoading(true);

    try {
      const apiFn = action === 'ask' ? askFrog : reasonFrog;
      const data = await apiFn(trimmed);

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsg.id
            ? {
                ...m,
                content: data.primaryText,
                actionType: action,
                reasoning: data.reasoning,
                scripture: data.scripture,
                reference: data.reference,
                prayer: data.prayer,
                sources: data.sources,
                isLoading: false,
              }
            : m,
        ),
      );
    } catch (err) {
      const errorText =
        err instanceof Error ? err.message : 'An unexpected error occurred.';

      setMessages((prev) =>
        prev.map((m) =>
          m.id === loadingMsg.id
            ? { ...m, content: errorText, isLoading: false, isError: true }
            : m,
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Fixed background layers */}
      <BackgroundFX />
      <FloatingHearts />

      {/* Page: full-height flex column, no overlap */}
      <div className="relative z-20 flex flex-col h-screen">
        {/* Sticky header */}
        <StickyHeader />

        {/* Scrollable content area */}
        <main className="flex-1 overflow-y-auto">
          {!hasHistory ? (
            <div className="flex flex-col min-h-full pb-4">
              <HeroSection />
              <VerseCard />
              <div className="flex-1 min-h-4" />
            </div>
          ) : (
            <div className="py-5">
              {messages.map((msg) => (
                <ChatMessageItem key={msg.id} message={msg} />
              ))}
              <div ref={bottomRef} className="h-2" />
            </div>
          )}
        </main>

        {/* Input anchored at bottom — never overlaps content */}
        <div
          className="flex-shrink-0 relative z-30"
          style={{
            background:
              'linear-gradient(to top, rgba(2,6,23,1) 70%, rgba(2,6,23,0) 100%)',
          }}
        >
          <ChatInput
            value={input}
            onChange={setInput}
            onAsk={() => submitMessage('ask')}
            onReason={() => submitMessage('reason')}
            isAskLoading={isAskLoading}
            isReasonLoading={isReasonLoading}
            hasHistory={hasHistory}
          />

          <footer className="text-center pb-3 text-[11px] text-slate-700">
            Powered by Scripture, prayer, and Christ-centered guidance.
          </footer>
        </div>
      </div>
    </>
  );
}
