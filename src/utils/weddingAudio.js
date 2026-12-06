/**
 * Pure Web Audio API Classical Wedding Chamber Synthesizer
 * Renders warm concert harp/piano harmonics, low-passed strings bass,
 * and stereo cathedral hall convolution reverb with zero external audio dependencies.
 */

const NOTE_FREQ = {
  C2: 65.41, D2: 73.42, E2: 82.41, F2: 87.31, 'F#2': 92.5, G2: 98.0, A2: 110.0, B2: 123.47,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, 'F#3': 185.0, G3: 196.0, A3: 220.0, B3: 246.94,
  C4: 261.63, 'C#4': 277.18, D4: 293.66, E4: 329.63, F4: 349.23, 'F#4': 369.99, G4: 392.0, 'G#4': 415.3, A4: 440.0, B4: 493.88,
  C5: 523.25, 'C#5': 554.37, D5: 587.33, E5: 659.25, F5: 698.46, 'F#5': 739.99, G5: 783.99, A5: 880.0, B5: 987.77
};

export const CLASSICAL_TRACKS = [
  {
    id: 'canon',
    title: 'Canon in D Major',
    composer: 'Johann Pachelbel',
    bpm: 64,
    // 8-bar timeless Pachelbel Canon chord cycle (D - A - Bm - F#m - G - D - G - A)
    bars: [
      { bass: 'D3', pad: ['F#3', 'A3'], arp: ['D4', 'F#4', 'A4', 'D5', 'F#5', 'A4', 'E5', 'D5'], melody: [{ n: 'F#5', at: 0, dur: 2 }, { n: 'E5', at: 2, dur: 2 }] },
      { bass: 'A2', pad: ['E3', 'A3'], arp: ['A3', 'C#4', 'E4', 'A4', 'E5', 'C#5', 'A4', 'E4'], melody: [{ n: 'E5', at: 0, dur: 2 }, { n: 'C#5', at: 2, dur: 2 }] },
      { bass: 'B2', pad: ['F#3', 'B3'], arp: ['B3', 'D4', 'F#4', 'B4', 'D5', 'F#4', 'B4', 'D5'], melody: [{ n: 'D5', at: 0, dur: 2 }, { n: 'B4', at: 2, dur: 2 }] },
      { bass: 'F#2', pad: ['C#4', 'F#4'], arp: ['F#3', 'A3', 'C#4', 'F#4', 'C#5', 'A4', 'F#4', 'C#4'], melody: [{ n: 'C#5', at: 0, dur: 2 }, { n: 'A4', at: 2, dur: 2 }] },
      { bass: 'G2', pad: ['D3', 'G3'], arp: ['G3', 'B3', 'D4', 'G4', 'B4', 'D5', 'B4', 'G4'], melody: [{ n: 'B4', at: 0, dur: 2 }, { n: 'G4', at: 2, dur: 2 }] },
      { bass: 'D2', pad: ['F#3', 'A3'], arp: ['D3', 'A3', 'D4', 'F#4', 'A4', 'D5', 'A4', 'F#4'], melody: [{ n: 'A4', at: 0, dur: 2 }, { n: 'F#4', at: 2, dur: 2 }] },
      { bass: 'G2', pad: ['D3', 'G3'], arp: ['G3', 'B3', 'D4', 'G4', 'B4', 'D5', 'G5', 'D5'], melody: [{ n: 'B4', at: 0, dur: 2 }, { n: 'D5', at: 2, dur: 2 }] },
      { bass: 'A2', pad: ['E3', 'A3'], arp: ['A3', 'C#4', 'E4', 'A4', 'C#5', 'E5', 'G5', 'E5'], melody: [{ n: 'C#5', at: 0, dur: 2 }, { n: 'E5', at: 2, dur: 2 }] }
    ]
  },
  {
    id: 'ave-maria',
    title: 'Ave Maria (Prelude)',
    composer: 'Franz Schubert',
    bpm: 58,
    bars: [
      { bass: 'C3', pad: ['E3', 'G3'], arp: ['C4', 'E4', 'G4', 'C5', 'E5', 'C5', 'G4', 'E4'], melody: [{ n: 'C5', at: 0, dur: 2.5 }, { n: 'B4', at: 2.5, dur: 0.75 }, { n: 'C5', at: 3.25, dur: 0.75 }] },
      { bass: 'A2', pad: ['E3', 'A3'], arp: ['A3', 'C4', 'E4', 'A4', 'C5', 'A4', 'E4', 'C4'], melody: [{ n: 'E5', at: 0, dur: 2 }, { n: 'D5', at: 2, dur: 2 }] },
      { bass: 'F2', pad: ['C4', 'F4'], arp: ['F3', 'A3', 'C4', 'F4', 'A4', 'C5', 'A4', 'F4'], melody: [{ n: 'A4', at: 0, dur: 2 }, { n: 'C5', at: 2, dur: 2 }] },
      { bass: 'G2', pad: ['D3', 'B3'], arp: ['G3', 'B3', 'D4', 'G4', 'B4', 'D5', 'B4', 'G4'], melody: [{ n: 'B4', at: 0, dur: 2.5 }, { n: 'A4', at: 2.5, dur: 1.5 }] },
      { bass: 'C3', pad: ['E3', 'G3'], arp: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'G4', 'C5'], melody: [{ n: 'E5', at: 0, dur: 2 }, { n: 'D5', at: 2, dur: 1 }, { n: 'C5', at: 3, dur: 1 }] },
      { bass: 'D3', pad: ['F3', 'A3'], arp: ['D3', 'A3', 'D4', 'F4', 'A4', 'D5', 'A4', 'F4'], melody: [{ n: 'A4', at: 0, dur: 2 }, { n: 'F4', at: 2, dur: 2 }] },
      { bass: 'G2', pad: ['D3', 'F3'], arp: ['G3', 'B3', 'D4', 'F4', 'B4', 'D5', 'B4', 'G4'], melody: [{ n: 'G4', at: 0, dur: 2 }, { n: 'B4', at: 2, dur: 2 }] },
      { bass: 'C3', pad: ['E3', 'G3'], arp: ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'E5', 'C5'], melody: [{ n: 'C5', at: 0, dur: 3.5 }] }
    ]
  },
  {
    id: 'wedding-march',
    title: 'Wedding March',
    composer: 'Felix Mendelssohn',
    bpm: 76,
    bars: [
      { bass: 'C3', pad: ['E3', 'G3'], arp: ['C4', 'E4', 'G4', 'C5', 'E5', 'G5', 'E5', 'C5'], melody: [{ n: 'C5', at: 0, dur: 0.5 }, { n: 'C5', at: 0.5, dur: 0.5 }, { n: 'C5', at: 1, dur: 0.5 }, { n: 'E5', at: 1.5, dur: 2.5 }] },
      { bass: 'F2', pad: ['A3', 'C4'], arp: ['F3', 'A3', 'C4', 'F4', 'A4', 'C5', 'F5', 'C5'], melody: [{ n: 'F5', at: 0, dur: 2 }, { n: 'D5', at: 2, dur: 1 }, { n: 'A4', at: 3, dur: 1 }] },
      { bass: 'G2', pad: ['B3', 'D4'], arp: ['G3', 'B3', 'D4', 'G4', 'B4', 'D5', 'G5', 'D5'], melody: [{ n: 'G5', at: 0, dur: 1.5 }, { n: 'E5', at: 1.5, dur: 1 }, { n: 'D5', at: 2.5, dur: 1.5 }] },
      { bass: 'C3', pad: ['E3', 'G3'], arp: ['C4', 'E4', 'G4', 'C5', 'G4', 'E4', 'C4', 'G4'], melody: [{ n: 'C5', at: 0, dur: 2 }, { n: 'E5', at: 2, dur: 2 }] },
      { bass: 'A2', pad: ['C4', 'E4'], arp: ['A3', 'C4', 'E4', 'A4', 'C5', 'E5', 'C5', 'A4'], melody: [{ n: 'A4', at: 0, dur: 2 }, { n: 'E5', at: 2, dur: 2 }] },
      { bass: 'D3', pad: ['F3', 'A3'], arp: ['D3', 'F3', 'A3', 'D4', 'F4', 'A4', 'D5', 'A4'], melody: [{ n: 'D5', at: 0, dur: 2 }, { n: 'C5', at: 2, dur: 1 }, { n: 'B4', at: 3, dur: 1 }] },
      { bass: 'G2', pad: ['D3', 'G3'], arp: ['G3', 'B3', 'D4', 'G4', 'D5', 'B4', 'G4', 'D4'], melody: [{ n: 'B4', at: 0, dur: 2 }, { n: 'D5', at: 2, dur: 2 }] },
      { bass: 'C3', pad: ['E3', 'G3'], arp: ['C4', 'G4', 'C5', 'E5', 'G5', 'E5', 'C5', 'G4'], melody: [{ n: 'C5', at: 0, dur: 3.5 }] }
    ]
  }
];

function createHallImpulse(ctx, seconds = 2.4, decay = 2.6) {
  const length = Math.floor(ctx.sampleRate * seconds);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    let prev = 0;
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      // Warm low-passed cathedral reflection tail
      const white = Math.random() * 2 - 1;
      prev = prev * 0.72 + white * 0.28;
      channelData[i] = prev * env;
    }
  }
  return impulse;
}

class ClassicalWeddingAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryBus = null;
    this.wetBus = null;
    this.isPlaying = false;
    this.trackIndex = 0;
    this.barIndex = 0;
    this.schedulerTimer = null;
    this.nextBarTime = 0;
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
      track: CLASSICAL_TRACKS[this.trackIndex]
    };
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 3;

      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 2800;
      warmthFilter.Q.value = 0.6;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.dryBus = this.ctx.createGain();
      this.dryBus.gain.value = 0.72;

      const convolver = this.ctx.createConvolver();
      convolver.buffer = createHallImpulse(this.ctx);

      this.wetBus = this.ctx.createGain();
      this.wetBus.gain.value = 0.34;

      this.dryBus.connect(warmthFilter);
      this.wetBus.connect(convolver);
      convolver.connect(warmthFilter);
      warmthFilter.connect(compressor);
      compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playHarpVoice(freq, startTime, duration = 2.0, gainLevel = 0.13) {
    if (!this.ctx || !freq) return;
    const ctx = this.ctx;

    const vGain = ctx.createGain();
    vGain.gain.setValueAtTime(0.0001, startTime);
    vGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.022);
    vGain.gain.exponentialRampToValueAtTime(gainLevel * 0.42, startTime + duration * 0.35);
    vGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(2600, startTime);
    toneFilter.frequency.exponentialRampToValueAtTime(620, startTime + duration);

    const oscMain = ctx.createOscillator();
    oscMain.type = 'triangle';
    oscMain.frequency.setValueAtTime(freq, startTime);

    const oscOvertone = ctx.createOscillator();
    oscOvertone.type = 'sine';
    oscOvertone.frequency.setValueAtTime(freq * 2, startTime);
    oscOvertone.detune.setValueAtTime(2.5, startTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.value = 0.22;

    oscMain.connect(toneFilter);
    oscOvertone.connect(overtoneGain);
    overtoneGain.connect(toneFilter);
    toneFilter.connect(vGain);

    vGain.connect(this.dryBus);
    vGain.connect(this.wetBus);

    oscMain.start(startTime);
    oscOvertone.start(startTime);
    oscMain.stop(startTime + duration + 0.08);
    oscOvertone.stop(startTime + duration + 0.08);
  }

  playStringPad(freq, startTime, duration = 3.6, gainLevel = 0.065) {
    if (!this.ctx || !freq) return;
    const ctx = this.ctx;

    const pGain = ctx.createGain();
    pGain.gain.setValueAtTime(0.0001, startTime);
    pGain.gain.linearRampToValueAtTime(gainLevel, startTime + 0.45);
    pGain.gain.setValueAtTime(gainLevel * 0.88, startTime + duration * 0.72);
    pGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 720;

    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);

    const oscWarm = ctx.createOscillator();
    oscWarm.type = 'sine';
    oscWarm.frequency.setValueAtTime(freq, startTime);
    oscWarm.detune.setValueAtTime(-3, startTime);

    osc.connect(padFilter);
    oscWarm.connect(padFilter);
    padFilter.connect(pGain);
    pGain.connect(this.dryBus);
    pGain.connect(this.wetBus);

    osc.start(startTime);
    oscWarm.start(startTime);
    osc.stop(startTime + duration + 0.1);
    oscWarm.stop(startTime + duration + 0.1);
  }

  scheduleNextBar() {
    if (!this.isPlaying || !this.ctx) return;

    const track = CLASSICAL_TRACKS[this.trackIndex];
    const bar = track.bars[this.barIndex % track.bars.length];
    const beatSec = 60 / track.bpm;
    const barSec = beatSec * 4;
    const t0 = this.nextBarTime;

    // Warm Cello & Strings Pad Chord
    this.playStringPad(NOTE_FREQ[bar.bass], t0, barSec * 1.04, 0.075);
    bar.pad.forEach((noteName) => {
      this.playStringPad(NOTE_FREQ[noteName], t0, barSec * 0.98, 0.036);
    });

    // Flowing 8th-Note Concert Harp Arpeggio
    bar.arp.forEach((noteName, stepIdx) => {
      const noteStart = t0 + stepIdx * (beatSec * 0.5);
      this.playHarpVoice(NOTE_FREQ[noteName], noteStart, beatSec * 2.3, 0.085);
    });

    // Expressive Singing Melody Line
    bar.melody.forEach((m) => {
      this.playHarpVoice(NOTE_FREQ[m.n], t0 + m.at * beatSec, m.dur * beatSec * 1.35, 0.145);
    });

    this.barIndex = (this.barIndex + 1) % track.bars.length;
    this.nextBarTime = t0 + barSec;
  }

  startScheduler() {
    if (!this.ctx) return;
    clearInterval(this.schedulerTimer);
    this.nextBarTime = this.ctx.currentTime + 0.08;
    this.scheduleNextBar();
    this.schedulerTimer = setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;
      while (this.nextBarTime < this.ctx.currentTime + 1.4) {
        this.scheduleNextBar();
      }
    }, 350);
  }

  play() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.isPlaying) return;

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.82, now + 0.9);
    this.startScheduler();
    this.notify();
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    clearInterval(this.schedulerTimer);
    this.schedulerTimer = null;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    }
    this.notify();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  nextTrack() {
    this.trackIndex = (this.trackIndex + 1) % CLASSICAL_TRACKS.length;
    this.barIndex = 0;
    if (this.isPlaying) {
      this.startScheduler();
    } else {
      this.play();
    }
    this.notify();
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

export const weddingAudio = new ClassicalWeddingAudioEngine();
