// Manages background wedding music playback using the uploaded MP3 track,
// with smooth fade-in on first user tap, seamless looping, mute toggle,
// and automatic pause/resume when the tab visibility changes.

const WEDDING_SONG_URL =
  '/assets/aistudio/Telugu_wedding_Invitation_2025__viral__ytshorts__trending_c7a14201.mp3';

class WeddingAudioPlayer {
  private audio: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private started = false;
  private muted = false;
  private visibilityBound = false;
  private readonly targetVolume = 0.85;

  private ensureAudio(): HTMLAudioElement {
    if (!this.audio) {
      const el = new Audio(WEDDING_SONG_URL);
      el.loop = true;
      el.preload = 'auto';
      el.volume = 0;
      this.audio = el;

      if (!this.visibilityBound) {
        document.addEventListener('visibilitychange', this.handleVisibility);
        this.visibilityBound = true;
      }
    }
    return this.audio;
  }

  private clearFade() {
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
  }

  private fadeTo(goal: number, durationMs: number, onComplete?: () => void) {
    const el = this.audio;
    if (!el) return;
    this.clearFade();

    const startVol = el.volume;
    const steps = 20;
    const stepTime = Math.max(20, durationMs / steps);
    let current = 0;

    this.fadeTimer = window.setInterval(() => {
      current += 1;
      const progress = Math.min(1, current / steps);
      el.volume = Math.max(0, Math.min(1, startVol + (goal - startVol) * progress));
      if (progress >= 1) {
        this.clearFade();
        onComplete?.();
      }
    }, stepTime);
  }

  private handleVisibility = () => {
    const el = this.audio;
    if (!el || !this.started) return;
    if (document.hidden) {
      el.pause();
    } else if (!this.muted) {
      el.play().catch(() => {});
    }
  };

  public start(): boolean {
    const el = this.ensureAudio();
    this.started = true;
    this.muted = false;
    el.muted = false;
    el.volume = 0.02;

    el.play()
      .then(() => {
        this.fadeTo(this.targetVolume, 1600);
      })
      .catch(() => {
        // Autoplay might be deferred on strict browsers until next tap
      });

    return true;
  }

  public toggleMute(): boolean {
    const el = this.ensureAudio();

    if (!this.started) {
      this.start();
      return false;
    }

    this.muted = !this.muted;
    if (this.muted) {
      this.fadeTo(0, 260, () => {
        if (this.muted) el.pause();
      });
    } else {
      el.muted = false;
      el.play()
        .then(() => this.fadeTo(this.targetVolume, 450))
        .catch(() => {});
    }

    return this.muted;
  }

  public isMuted(): boolean {
    return this.muted || !this.started;
  }

  public stop() {
    this.clearFade();
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
    }
    this.started = false;
  }
}

export const weddingAudio = new WeddingAudioPlayer();
