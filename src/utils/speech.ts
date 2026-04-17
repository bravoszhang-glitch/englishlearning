// 英文 TTS 发音工具 —— 基于浏览器 Web Speech API

const DEFAULT_LANG = 'en-US';
const DEFAULT_RATE = 0.85; // 稍慢,适合儿童跟读
const DEFAULT_PITCH = 1.1; // 稍高,声音更亲切

let cachedVoice: SpeechSynthesisVoice | null = null;

function pickEnglishVoice(): SpeechSynthesisVoice | null {
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  // 优先级:带 "female" 或 "child" 的 → en-US → 任何 en
  const femaleOrChild = voices.find(
    (v) => /en/i.test(v.lang) && /female|child|kid|girl/i.test(v.name)
  );
  const enUS = voices.find((v) => v.lang === 'en-US');
  const anyEn = voices.find((v) => /^en/i.test(v.lang));
  cachedVoice = femaleOrChild || enUS || anyEn || null;
  return cachedVoice;
}

// 有些浏览器 getVoices() 异步加载,监听一次以便缓存
if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
    pickEnglishVoice();
  };
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function speak(
  text: string,
  opts: { rate?: number; pitch?: number; lang?: string } = {}
): void {
  if (!isSpeechSupported() || !text) return;
  window.speechSynthesis.cancel(); // 先停掉正在播放的
  const utt = new SpeechSynthesisUtterance(text);
  utt.lang = opts.lang || DEFAULT_LANG;
  utt.rate = opts.rate ?? DEFAULT_RATE;
  utt.pitch = opts.pitch ?? DEFAULT_PITCH;
  const voice = pickEnglishVoice();
  if (voice) utt.voice = voice;
  window.speechSynthesis.speak(utt);
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}
