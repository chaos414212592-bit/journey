// Procedural Web Audio synthesizer inspired by Guqin (古琴) harmonics & Bianzhong (青铜编钟)
// Uses Chinese Pentatonic Scale (宫商角徵羽: C, D, E, G, A)

class GuqinSoundscape {
  private ctx: AudioContext | null = null;
  private enabled = true;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public playPluck(side: 'left' | 'right'): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Pentatonic frequencies: Left -> G3/D4 (warm grounding), Right -> A3/E4 (clear bright)
    const freqs = side === 'left' ? [196.0, 293.66] : [220.0, 329.63];
    const now = ctx.currentTime;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.045);
      gain.gain.exponentialRampToValueAtTime(0.065, now + idx * 0.045 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.045 + 0.95);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.045);
      osc.stop(now + idx * 0.045 + 1.0);
    });
  }

  public playRelicChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // C5 -> G5 -> A5 bronze harmonic chime
    const notes = [523.25, 659.25, 783.99];
    const now = ctx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.055, now + idx * 0.09 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.09 + 1.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 1.4);
    });
  }

  public playEraBell(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Deep resonant Bianzhong bell (C3 + C4 + G4)
    const partials = [
      { freq: 130.81, amp: 0.09, dur: 2.1 },
      { freq: 261.63, amp: 0.05, dur: 1.7 },
      { freq: 392.0, amp: 0.03, dur: 1.4 },
    ];
    const now = ctx.currentTime;

    partials.forEach(({ freq, amp, dur }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(amp, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    });
  }
}

export const soundscape = new GuqinSoundscape();
