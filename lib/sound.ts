"use client";

export type SoundEffect = "click" | "open" | "close" | "success" | "bubble" | "error";

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  duration: number,
  startOffset = 0,
  type: OscillatorType = "sine",
  gainPeak = 0.045,
  freqEnd?: number
) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (freqEnd !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playRetroSound(effect: SoundEffect) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    switch (effect) {
      case "click":
        playTone(ctx, 880, 0.055, 0, "triangle", 0.035, 620);
        break;
      case "open":
        playTone(ctx, 523.25, 0.11, 0, "sine", 0.04, 659.25);
        playTone(ctx, 783.99, 0.16, 0.06, "sine", 0.035, 1046.5);
        break;
      case "close":
        playTone(ctx, 640, 0.09, 0, "sine", 0.03, 420);
        break;
      case "bubble":
        playTone(ctx, 340, 0.09, 0, "sine", 0.045, 920);
        break;
      case "success":
        playTone(ctx, 523.25, 0.12, 0, "sine", 0.04);
        playTone(ctx, 659.25, 0.12, 0.08, "sine", 0.04);
        playTone(ctx, 783.99, 0.14, 0.16, "sine", 0.04);
        playTone(ctx, 1046.5, 0.28, 0.24, "triangle", 0.045);
        break;
      case "error":
        playTone(ctx, 260, 0.14, 0, "sawtooth", 0.025, 190);
        playTone(ctx, 190, 0.2, 0.11, "sawtooth", 0.025, 140);
        break;
    }
  } catch {
    // Ignore Web Audio errors on restricted devices
  }
}
