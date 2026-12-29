/**
 * 한국어 음성 코칭 (Web Speech API) + 부드러운 웰니스 효과음 (Web Audio API)
 */

window.CoachAudio = (function () {
  let enabled = true;
  let audioCtx = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
  }

  function playTone(freq, duration = 0.14, type = 'sine', volume = 0.12, delay = 0) {
    if (!enabled) return;
    try {
      ensureAudioCtx();
      if (!audioCtx) return;
      const now = audioCtx.currentTime + delay;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (_) {
      // Ignore audio errors on restricted devices
    }
  }

  function getKoreanVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang === 'ko-KR' && /Google|Yuna|Sora|Heami|SunHi/i.test(v.name)) ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ko')) ||
      null
    );
  }

  function speak(text) {
    if (!enabled || !text || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'ko-KR';
      utter.rate = 0.94;
      utter.pitch = 1.02;
      utter.volume = 1.0;
      const koVoice = getKoreanVoice();
      if (koVoice) utter.voice = koVoice;
      window.speechSynthesis.speak(utter);
    } catch (_) {
      // Ignore TTS errors
    }
  }

  function stopSpeaking() {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
  }

  return {
    unlock() {
      ensureAudioCtx();
      if ('speechSynthesis' in window) {
        window.speechSynthesis.getVoices();
      }
    },
    setEnabled(val) {
      enabled = !!val;
      if (!enabled) stopSpeaking();
    },
    isEnabled() {
      return enabled;
    },
    speak,
    stopSpeaking,
    beepTick() {
      playTone(660, 0.11, 'sine', 0.1);
    },
    chimeStart() {
      playTone(523.25, 0.16, 'sine', 0.13, 0);
      playTone(659.25, 0.22, 'sine', 0.14, 0.13);
    },
    chimeRest() {
      playTone(587.33, 0.16, 'sine', 0.12, 0);
      playTone(440.0, 0.24, 'sine', 0.12, 0.14);
    },
    chimeComplete() {
      playTone(523.25, 0.18, 'sine', 0.14, 0);
      playTone(659.25, 0.18, 'sine', 0.14, 0.14);
      playTone(783.99, 0.2, 'sine', 0.15, 0.28);
      playTone(1046.5, 0.42, 'sine', 0.15, 0.42);
    }
  };
})();
