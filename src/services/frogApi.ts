import type { FrogResponse } from '../types';

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined) ??
  'http://localhost:8000';

const ENDPOINT_ASK = '/api/frog/ask';
const ENDPOINT_REASON = '/api/frog/reason';

function str(v: unknown): string | undefined {
  return typeof v === 'string' && v.trim() ? v.trim() : undefined;
}

function normalise(raw: any): FrogResponse {
  // If backend accidentally returns JSON as string
  if (typeof raw === 'string') {
    try {
      raw = JSON.parse(raw);
    } catch {
      return { primaryText: raw };
    }
  }

  const reasoningTrace =
    raw?.reasoning_trace && typeof raw.reasoning_trace === 'object'
      ? Object.values(raw.reasoning_trace).join('\n')
      : undefined;

  return {
    primaryText:
      str(raw?.message) ??
      str(raw?.answer) ??
      str(raw?.response) ??
      str(raw?.final_answer) ??
      str(raw?.biblical_theme) ??
      str(raw?.emotion) ??
      'Reasoning completed.',

    reasoning:
      str(raw?.reasoning) ??
      str(raw?.thinking) ??
      reasoningTrace,

    scripture: Array.isArray(raw?.scriptures)
      ? raw.scriptures.map(String).join('\n')
      : str(raw?.scripture) ?? str(raw?.verse),

    reference: str(raw?.reference) ?? str(raw?.citation),

    prayer: str(raw?.prayer),

    sources: Array.isArray(raw?.sources_used)
      ? raw.sources_used.map(String)
      : Array.isArray(raw?.sources)
        ? raw.sources.map(String)
        : undefined,

    nextStepTitle: str(raw?.next_step_title),
    nextStepContent: str(raw?.next_step_content),
  };
}

function offlineFallback(question: string): FrogResponse {
  return {
    primaryText:
      `FROG.AI backend is not reachable right now. Please make sure FastAPI is running on http://localhost:8000.`,
    scripture: '',
    reference: '',
    sources: [],
  };
}

async function fetchFrog(endpoint: string, question: string): Promise<FrogResponse> {
  try {
    const res = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question }),
    });

    if (!res.ok) {
      return {
        primaryText: `Server error ${res.status}: ${res.statusText}`,
        sources: [],
      };
    }

    const raw = await res.json();
    console.log('FROG API Response:', raw);

    return normalise(raw);
  } catch {
    return offlineFallback(question);
  }
}

export function askFrog(question: string): Promise<FrogResponse> {
  return fetchFrog(ENDPOINT_ASK, question);
}

export function reasonFrog(question: string): Promise<FrogResponse> {
  return fetchFrog(ENDPOINT_REASON, question);
}