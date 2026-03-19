let currentAudio: HTMLAudioElement | null = null;
let voicesLoaded = false;

// Preload voices on page load
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      voicesLoaded = true;
      resolve(voices);
      return;
    }
    window.speechSynthesis.onvoiceschanged = () => {
      voicesLoaded = true;
      resolve(window.speechSynthesis.getVoices());
    };
    // Timeout fallback
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 2000);
  });
}

function findBestVoice(voices: SpeechSynthesisVoice[], lang: 'en' | 'mr'): SpeechSynthesisVoice | null {
  if (lang === 'mr') {
    // Priority 1: Marathi voices (Microsoft Aarohi on Windows)
    const marathiVoice = voices.find(v => v.lang === 'mr-IN' || v.lang.startsWith('mr'));
    if (marathiVoice) return marathiVoice;

    // Priority 2: Hindi voices (very close to Marathi pronunciation)
    const hindiVoice = voices.find(v => v.lang === 'hi-IN' || v.lang.startsWith('hi'));
    if (hindiVoice) return hindiVoice;

    // Priority 3: Any Indian voice
    const indianVoice = voices.find(v => v.lang.endsWith('-IN'));
    if (indianVoice) return indianVoice;
  } else {
    // English Indian voice
    const enInVoice = voices.find(v => v.lang === 'en-IN');
    if (enInVoice) return enInVoice;

    const enVoice = voices.find(v => v.lang.startsWith('en'));
    if (enVoice) return enVoice;
  }
  return null;
}

export async function speak(text: string, lang: 'en' | 'mr' = 'en') {
  stopSpeaking();

  // Try Google TTS first (better quality)
  try {
    await speakWithGoogleTTS(text, lang);
    return;
  } catch {
    // Fall back to browser TTS
  }

  // Browser TTS fallback
  if (!('speechSynthesis' in window)) return;

  const voices = voicesLoaded ? window.speechSynthesis.getVoices() : await loadVoices();
  const bestVoice = findBestVoice(voices, lang);

  // Split into sentences for more natural speech
  const sentences = text.split(/(?<=[.!?।])\s+/).filter(s => s.trim());

  for (const sentence of sentences) {
    await speakSentence(sentence, lang, bestVoice);
  }
}

function speakSentence(text: string, lang: 'en' | 'mr', voice: SpeechSynthesisVoice | null): Promise<void> {
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text);

    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = lang === 'mr' ? 'hi-IN' : 'en-IN'; // Use Hindi as fallback for Marathi
    }

    utterance.rate = lang === 'mr' ? 0.8 : 0.9; // Slower for Marathi
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    window.speechSynthesis.speak(utterance);
  });
}

// Google Translate TTS (better Marathi quality)
function speakWithGoogleTTS(text: string, lang: 'en' | 'mr'): Promise<void> {
  return new Promise((resolve, reject) => {
    // Split into chunks of ~180 chars
    const chunks = splitText(text, 180);
    playChunksSequentially(chunks, lang === 'mr' ? 'mr' : 'en', 0, resolve, reject);
  });
}

function splitText(text: string, maxLen: number): string[] {
  const chunks: string[] = [];
  const sentences = text.split(/(?<=[.!?।])\s+/);
  let current = '';
  for (const sentence of sentences) {
    if ((current + ' ' + sentence).length > maxLen && current) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += (current ? ' ' : '') + sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function playChunksSequentially(chunks: string[], lang: string, index: number, resolve: () => void, reject: (e: Error) => void) {
  if (index >= chunks.length) { resolve(); return; }

  const encoded = encodeURIComponent(chunks[index]);
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=${lang}&client=tw-ob&q=${encoded}`;

  const audio = new Audio(url);
  currentAudio = audio;

  audio.onended = () => {
    currentAudio = null;
    playChunksSequentially(chunks, lang, index + 1, resolve, reject);
  };

  audio.onerror = () => {
    currentAudio = null;
    reject(new Error('Google TTS failed'));
  };

  audio.play().catch(() => {
    currentAudio = null;
    reject(new Error('Google TTS blocked'));
  });
}

export function stopSpeaking() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeaking(): boolean {
  return currentAudio !== null || ('speechSynthesis' in window && window.speechSynthesis.speaking);
}

// Preload voices on import
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
}
