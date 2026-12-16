import type { MusicTrackId } from '../types/letter';

interface NoteStep {
  freq: number;
  duration: number;
}

// Gentle music-box frequencies (Hz)
const SILENT_NIGHT_MELODY: NoteStep[] = [
  { freq: 392.0, duration: 0.7 }, // G4
  { freq: 440.0, duration: 0.35 }, // A4
  { freq: 392.0, duration: 0.5 }, // G4
  { freq: 329.63, duration: 1.1 }, // E4
  { freq: 392.0, duration: 0.7 }, // G4
  { freq: 440.0, duration: 0.35 }, // A4
  { freq: 392.0, duration: 0.5 }, // G4
  { freq: 329.63, duration: 1.1 }, // E4
  { freq: 587.33, duration: 0.8 }, // D5
  { freq: 587.33, duration: 0.45 }, // D5
  { freq: 493.88, duration: 1.1 }, // B4
  { freq: 523.25, duration: 0.8 }, // C5
  { freq: 523.25, duration: 0.45 }, // C5
  { freq: 392.0, duration: 1.2 }, // G4
];

const WINTER_CHIMES_MELODY: NoteStep[] = [
  { freq: 523.25, duration: 0.65 }, // C5
  { freq: 659.25, duration: 0.65 }, // E5
  { freq: 587.33, duration: 0.65 }, // D5
  { freq: 493.88, duration: 0.9 }, // B4
  { freq: 440.0, duration: 0.65 }, // A4
  { freq: 523.25, duration: 0.65 }, // C5
  { freq: 392.0, duration: 1.2 }, // G4
  { freq: 440.0, duration: 0.65 }, // A4
  { freq: 587.33, duration: 0.65 }, // D5
  { freq: 523.25, duration: 1.3 }, // C5
];

class ChristmasAudioPlayer {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private activeTrack: MusicTrackId = 'silent-night';

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playBellNote(freq: number, duration: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const oscPrimary = ctx.createOscillator();
    const oscHarmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    oscPrimary.type = 'sine';
    oscPrimary.frequency.setValueAtTime(freq, now);

    oscHarmonic.type = 'triangle';
    oscHarmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.08, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.45);

    oscPrimary.connect(gain);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    oscPrimary.start(now);
    oscHarmonic.start(now);
    oscPrimary.stop(now + duration + 0.5);
    oscHarmonic.stop(now + duration + 0.5);
  }

  private scheduleNext(): void {
    if (!this.isPlaying || this.activeTrack === 'none') return;

    const melody =
      this.activeTrack === 'winter-chimes'
        ? WINTER_CHIMES_MELODY
        : SILENT_NIGHT_MELODY;

    const note = melody[this.stepIndex % melody.length];
    this.playBellNote(note.freq, note.duration);
    this.stepIndex = (this.stepIndex + 1) % melody.length;

    this.timerId = window.setTimeout(() => {
      this.scheduleNext();
    }, note.duration * 1000);
  }

  start(track: MusicTrackId): void {
    this.stop();
    if (track === 'none') return;
    this.activeTrack = track;
    this.stepIndex = 0;
    this.isPlaying = true;
    this.ensureContext();
    this.scheduleNext();
  }

  stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }
}

export const christmasAudio = new ChristmasAudioPlayer();
