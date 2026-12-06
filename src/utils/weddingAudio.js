import amazingGraceAudio from '../assets/HAUSER-Amazing-Grace.m4a';

export const CLASSICAL_TRACKS = [
  {
    id: 'amazing-grace',
    title: 'Amazing Grace',
    composer: 'HAUSER',
    src: amazingGraceAudio
  }
];

/**
 * HTML5 Audio Wedding Soundtrack Controller
 * Streams HAUSER's Amazing Grace smoothly on gesture with gentle volume fade-in.
 */
class WeddingAudioEngine {
  constructor() {
    this.audio = null;
    this.isPlaying = false;
    this.trackIndex = 0;
    this.fadeRaf = null;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    fn(this.getState());
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      trackIndex: this.trackIndex,
      track: CLASSICAL_TRACKS[this.trackIndex],
      totalTracks: CLASSICAL_TRACKS.length
    };
  }

  ensureAudio() {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return null;
    if (!this.audio) {
      const track = CLASSICAL_TRACKS[this.trackIndex];
      const audio = new Audio(track.src);
      audio.loop = true;
      audio.preload = 'metadata';
      audio.volume = 0;
      audio.addEventListener('play', () => {
        if (!this.isPlaying) {
          this.isPlaying = true;
          this.notify();
        }
      });
      audio.addEventListener('pause', () => {
        if (this.isPlaying) {
          this.isPlaying = false;
          this.notify();
        }
      });
      this.audio = audio;
    }
    return this.audio;
  }

  fadeVolume(targetVolume, durationMs = 650, onDone) {
    if (!this.audio) {
      onDone?.();
      return;
    }
    if (this.fadeRaf !== null) {
      cancelAnimationFrame(this.fadeRaf);
      this.fadeRaf = null;
    }
    const startVol = this.audio.volume;
    const startTime = performance.now();

    const step = (now) => {
      if (!this.audio) return;
      const progress = Math.min(1, (now - startTime) / durationMs);
      this.audio.volume = Math.max(0, Math.min(1, startVol + (targetVolume - startVol) * progress));
      if (progress < 1) {
        this.fadeRaf = requestAnimationFrame(step);
      } else {
        this.fadeRaf = null;
        onDone?.();
      }
    };

    this.fadeRaf = requestAnimationFrame(step);
  }

  play() {
    const audio = this.ensureAudio();
    if (!audio) return;

    this.isPlaying = true;
    this.notify();

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          this.fadeVolume(0.85, 750);
        })
        .catch(() => {
          this.isPlaying = false;
          this.notify();
        });
    } else {
      this.fadeVolume(0.85, 750);
    }
  }

  pause() {
    if (!this.audio) return;
    this.isPlaying = false;
    this.notify();
    this.fadeVolume(0, 280, () => {
      if (!this.isPlaying && this.audio) {
        this.audio.pause();
      }
    });
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  nextTrack() {
    const nextIndex = (this.trackIndex + 1) % CLASSICAL_TRACKS.length;
    this.trackIndex = nextIndex;
    const audio = this.ensureAudio();
    if (!audio) return;

    if (CLASSICAL_TRACKS.length > 1) {
      audio.src = CLASSICAL_TRACKS[this.trackIndex].src;
    }
    audio.currentTime = 0;
    this.play();
  }

  /**
   * Starts gently when the user unlocks audio by tapping the Wedding Envelope Seal.
   */
  startFromGesture() {
    if (!this.isPlaying) {
      this.play();
    }
  }
}

export const weddingAudio = new WeddingAudioEngine();
