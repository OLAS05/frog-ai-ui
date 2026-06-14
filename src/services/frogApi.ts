import type { FrogResponse } from '../types';

// ─── Configuration ─────────────────────────────────────────────────────────────
const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  'http://localhost:8000';

// ─── Endpoints ─────────────────────────────────────────────────────────────────
const ENDPOINT_ASK = '/api/frog/ask';
const ENDPOINT_REASON = '/api/frog/reason';

const UNREACHABLE_MSG =
  'FROG.AI backend is not reachable. Please make sure FastAPI is running on ' +
  API_BASE_URL +
  '.';

// ─── Response normaliser ────────────────────────────────────────────────────────
function normalise(raw: Record<string, unknown>): FrogResponse {
  const reasoningTrace =
    raw.reasoning_trace && typeof raw.reasoning_trace === 'object'
      ? Object.values(raw.reasoning_trace as Record<string, string>).join('\n')
      : undefined;

  const primaryText =
    str(raw.message) ??
    str(raw.final_guidance) ??
    str(raw.final_answer) ??
    str(raw.answer) ??
    str(raw.response) ??
    str(raw.guidance) ??
    str(raw.result) ??
    str(raw.biblical_theme) ??
    'No response received from backend.';

  const reasoning =
    str(raw.reasoning) ??
    str(raw.thinking) ??
    reasoningTrace ??
    (Array.isArray(raw.reasoning_steps)
      ? (raw.reasoning_steps as string[]).join('\n')
      : undefined) ??
    (Array.isArray(raw.next_steps)
      ? (raw.next_steps as string[]).join('\n')
      : undefined);

  const scripture =
    str(raw.scripture) ??
    str(raw.verse) ??
    (Array.isArray(raw.scriptures)
      ? (raw.scriptures as string[]).join('\n')
      : undefined);

  const reference = str(raw.reference) ?? str(raw.citation);

  const prayer = str(raw.prayer);
  
  const nextStepTitle = str(raw.next_step_title);
  
  const nextStepContent = str(raw.next_step_content);

  const sources =
    Array.isArray(raw.sources)
      ? (raw.sources as string[])
      : Array.isArray(raw.sources_used)
        ? (raw.sources_used as string[])
        : undefined;

  return {
    primaryText,
    reasoning,
    scripture,
    reference,
    prayer,
    sources,
    nextStepTitle,
    nextStepContent,
  };
}

function str(v: unknown): string | undefined {
  return typeof v === 'string' && v.trim() ? v.trim() : undefined;
}

// ─── Mock fallbacks ─────────────────────────────────────────────────────────────
function mockAsk(question: string): FrogResponse {
  return {
    primaryText:
      `[Demo mode — backend offline] Your question was: "${question}". ` +
      `God hears you. "Call to me and I will answer you." — Jeremiah 33:3`,
    scripture:
      'Call to me and I will answer you and tell you great and unsearchable things you do not know.',
    reference: 'Jeremiah 33:3',
    sources: ['Bible (NIV)', 'FROG.AI Demo'],
  };
}

function mockReason(question: string): FrogResponse {
  return {
    primaryText:
      `[Demo mode — backend offline] Reasoning about: "${question}". ` +
      `Bring this before the Lord; He who began a good work in you will carry it to completion.`,
    reasoning:
      'Step 1: Acknowledge the question in prayer.\n' +
      'Step 2: Search Scripture for relevant guidance.\n' +
      "Step 3: Trust God's wisdom over human understanding.",
    scripture:
      'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you.',
    reference: 'Jeremiah 29:11',
    sources: ['Bible (NIV)', 'FROG.AI Demo'],
  };
}

// ─── Core fetch helper ──────────────────────────────────────────────────────────
async function fetchFrog(
  endpoint: string,
  question: string,
  fallback: (q: string) => FrogResponse,
): Promise<FrogResponse> {
  let res: Response;

  try {
    res = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ question }),
      signal: AbortSignal.timeout(30000),
    });
  } catch (err) {
    if (
      err instanceof TypeError ||
      (err instanceof DOMException && err.name === 'TimeoutError')
    ) {
      return fallback(question);
    }

    throw new Error(UNREACHABLE_MSG);
  }

  if (!res.ok) {
    throw new Error(`Server error ${res.status}: ${res.statusText}`);
  }

  const raw = (await res.json()) as Record<string, unknown>;

  console.log('FROG API Response:', raw);

  return normalise(raw);
}

// ─── Exported functions ─────────────────────────────────────────────────────────
export function askFrog(question: string): Promise<FrogResponse> {
  return fetchFrog(ENDPOINT_ASK, question, mockAsk);
}

export function reasonFrog(question: string): Promise<FrogResponse> {
  return fetchFrog(ENDPOINT_REASON, question, mockReason);
}