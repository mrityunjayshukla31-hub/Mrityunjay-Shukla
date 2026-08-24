// Gentle web-audio synthesizer for sweet sound effects and a calm music box melody
class SoundEffects {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private isBgmPlaying: boolean = false;
  private bgmTimeout: number | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public playPop() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  }

  public playSparkle() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);

      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.06 + 0.25);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.06);
      osc.stop(ctx.currentTime + idx * 0.06 + 0.25);
    });
  }

  public playHeartBeat() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    [0, 0.15].forEach((delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(85, ctx.currentTime + delay);
      osc.frequency.exponentialRampToValueAtTime(45, ctx.currentTime + delay + 0.1);

      gain.gain.setValueAtTime(0.2, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.1);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.1);
    });
  }

  public playTada() {
    if (this.isMuted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5]; // C5, E5, G5, C6, E6
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);

      gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.6);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + idx * 0.08);
      osc.stop(ctx.currentTime + idx * 0.08 + 0.6);
    });
  }

  // Soft Music Box Ambient Melody
  public toggleMusicBox(onStateChange?: (playing: boolean) => void) {
    if (this.isBgmPlaying) {
      this.stopMusicBox();
      onStateChange?.(false);
      return false;
    } else {
      this.startMusicBox();
      onStateChange?.(true);
      return true;
    }
  }

  public startMusicBox() {
    this.isBgmPlaying = true;
    this.playNextMusicBoxLoop();
  }

  public stopMusicBox() {
    this.isBgmPlaying = false;
    if (this.bgmTimeout) {
      window.clearTimeout(this.bgmTimeout);
      this.bgmTimeout = null;
    }
  }

  private playNextMusicBoxLoop() {
    if (!this.isBgmPlaying) return;
    const ctx = this.getContext();
    if (!ctx) return;

    // Sweet melodic motif in F Major / C Major (Gentle, nostalgic)
    // Melody notes (freq in Hz, duration, delay)
    const melody: [number, number, number][] = [
      [523.25, 0.4, 0.0],  // C5
      [659.25, 0.4, 0.4],  // E5
      [783.99, 0.4, 0.8],  // G5
      [880.00, 0.6, 1.2],  // A5
      [783.99, 0.6, 1.8],  // G5
      [659.25, 0.5, 2.4],  // E5
      [587.33, 0.5, 3.0],  // D5
      [523.25, 0.8, 3.6],  // C5
      // Part 2
      [659.25, 0.4, 4.4],  // E5
      [783.99, 0.4, 4.8],  // G5
      [1046.5, 0.8, 5.2],  // C6
      [987.77, 0.5, 6.0],  // B5
      [880.00, 0.5, 6.6],  // A5
      [783.99, 0.9, 7.2],  // G5
      // Resolution
      [659.25, 0.5, 8.2],  // E5
      [587.33, 0.6, 8.8],  // D5
      [523.25, 1.2, 9.4],  // C5
    ];

    melody.forEach(([freq, dur, delay]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

      // Music box bell chime envelope
      gain.gain.setValueAtTime(0.07, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + dur * 1.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + dur * 1.5);
    });

    // Schedule next loop
    this.bgmTimeout = window.setTimeout(() => {
      if (this.isBgmPlaying) {
        this.playNextMusicBoxLoop();
      }
    }, 11000);
  }

  public getIsPlaying(): boolean {
    return this.isBgmPlaying;
  }
}

export const sounds = new SoundEffects();
