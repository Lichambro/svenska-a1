let cachedVoices: SpeechSynthesisVoice[] = [];
let activeListeners: Array<(speaking: boolean) => void> = [];

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function loadSwedishVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  const voices = window.speechSynthesis.getVoices();
  if (voices.length > 0) cachedVoices = voices;
  return cachedVoices.filter((v) => v.lang.toLowerCase().startsWith('sv'));
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadSwedishVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    loadSwedishVoices();
  });
}

export function subscribeSpeaking(cb: (speaking: boolean) => void): () => void {
  activeListeners.push(cb);
  return () => {
    activeListeners = activeListeners.filter((x) => x !== cb);
  };
}

function notifySpeaking(state: boolean) {
  activeListeners.forEach((cb) => cb(state));
}

export function cleanTextForSpeech(text: string): string {
  return text
    .replace(/\(finns bara i plural\)/gi, '')
    .replace(/\((en-ord|ett-ord|plural|infinitiv|presens|preteritum|repetition|ett vardagligt.*)\)/gi, '')
    .replace(/^\d+:[ae]\s+/i, '')
    .replace(/^[-–—]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakSwedish(
  rawText: string,
  rate = 0.92,
  callbacks?: { onStart?: () => void; onEnd?: () => void }
): boolean {
  if (!isSpeechSupported()) return false;
  const text = cleanTextForSpeech(rawText);
  if (!text) return false;

  try {
    // Cancel any ongoing utterance cleanly
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'sv-SE';
    utterance.rate = Math.max(0.5, Math.min(1.2, rate));
    utterance.pitch = 1;

    const svVoices = loadSwedishVoices();
    const preferred =
      svVoices.find((v) => /alva|klara|oskar|sv-se/i.test(v.name + ' ' + v.lang)) ||
      svVoices[0];
    if (preferred) {
      utterance.voice = preferred;
    }

    utterance.onstart = () => {
      notifySpeaking(true);
      callbacks?.onStart?.();
    };
    utterance.onend = () => {
      notifySpeaking(false);
      callbacks?.onEnd?.();
    };
    utterance.onerror = () => {
      notifySpeaking(false);
      callbacks?.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    notifySpeaking(false);
    callbacks?.onEnd?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } finally {
    notifySpeaking(false);
  }
}
