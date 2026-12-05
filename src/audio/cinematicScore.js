/**
 * Procedural Web Audio API Cinematic Score Engine — THE LAST HUMAN LIBRARY
 * 100% original synthesis: dark ambient drone, orchestral string pads,
 * felt-piano motifs, subtle sci-fi harmonics, and story-synchronized swells.
 * Requires explicit user interaction before starting (no forced autoplay).
 */

const NOTES = {
  D1: 36.71,
  D2: 73.42,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  Fs5: 739.99,
  A5: 880.0,
};

const HAPPY_LIBRARY_CHORDS = [
  [NOTES.D3, NOTES.Fs3, NOTES.A3, NOTES.E4], // Dmaj9
  [NOTES.G3, NOTES.B3, NOTES.D4, NOTES.Fs4], // Gmaj7
  [NOTES.A3, NOTES.Cs4, NOTES.E4, NOTES.B4], // Aadd9
  [NOTES.D3, NOTES.Fs3, NOTES.A3, NOTES.D4], // D major resolve
];

const PROGRESSION = [
  { root: NOTES.D2, chord: [NOTES.D3, NOTES.A3, NOTES.E4, NOTES.F4], melody: [NOTES.A4, NOTES.F4, NOTES.E4] },
  { root: NOTES.Bb2, chord: [NOTES.D3, NOTES.F3, NOTES.A3, NOTES.D4], melody: [NOTES.D4, NOTES.A4, NOTES.C5] },
  { root: NOTES.G2, chord: [NOTES.G3, NOTES.Bb3, NOTES.D4, NOTES.A4], melody: [NOTES.Bb4, NOTES.A4, NOTES.G4] },
  { root: NOTES.A2, chord: [NOTES.E3, NOTES.A3, NOTES.D4, NOTES.E4], melody: [NOTES.E4, NOTES.A4, NOTES.D5] },
];

class CinematicScoreEngine {
  constructor() {
    this.ctx = null;
    this.isAvailable =
      typeof window !== 'undefined' &&
      Boolean(window.AudioContext || window.webkitAudioContext);
    this.isEnabled = false;
    this.stage = 'opening';
    this.stepIndex = 0;
    this.chordIndex = 0;

    this.masterGain = null;
    this.reverbSend = null;
    this.musicReverbSend = null;
    this.padFilter = null;
    this.padGain = null;
    this.droneGain = null;
    this.rainGain = null;
    this.rainFilter = null;
    this.windGain = null;
    this.floodGain = null;
    this.padVoices = [];
    this.loopTimer = null;
    this.fadeTimer = null;
    this.happyArpeggioTimers = [];
    this.stageTimers = [];
    this.thunderNoiseBuffer = null;
    this.activeThunderGain = null;
    this.lastThunderAt = 0;
    this.lastPianoAt = 0;
    this.lastShimmerAt = 0;
    this.lastStageCueAt = 0;
    this.lastDoorPortalAt = 0;
    this.lastSfxAt = {};
  }

  isCompactDevice() {
    if (typeof window === 'undefined') return false;
    return (
      window.innerWidth < 1024 ||
      Boolean(window.matchMedia && window.matchMedia('(pointer: coarse)').matches)
    );
  }

  async ensureResumed() {
    if (!this.ctx) return;
    if (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted') {
      await this.ctx.resume();
    }
  }

  canTriggerSfx(key, cooldownMs = 90) {
    const nowMs = performance.now();
    const prev = this.lastSfxAt[key] || 0;
    if (nowMs - prev < cooldownMs) return false;
    this.lastSfxAt[key] = nowMs;
    return true;
  }

  clearHappyTimers() {
    if (this.happyArpeggioTimers.length > 0) {
      this.happyArpeggioTimers.forEach((id) => window.clearTimeout(id));
      this.happyArpeggioTimers = [];
    }
  }

  clearStageTimers() {
    if (this.stageTimers.length > 0) {
      this.stageTimers.forEach((id) => window.clearTimeout(id));
      this.stageTimers = [];
    }
  }

  createImpulseResponse(ctx, duration = 3.4, decay = 2.6) {
    const length = Math.floor(ctx.sampleRate * duration);
    const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch += 1) {
      const data = impulse.getChannelData(ch);
      for (let i = 0; i < length; i += 1) {
        const envelope = Math.pow(1 - i / length, decay);
        data[i] = (Math.random() * 2 - 1) * envelope * 0.45;
      }
    }
    return impulse;
  }

  initGraph() {
    if (this.ctx || !this.isAvailable) return false;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    let ctx;
    try {
      ctx = new AudioCtx({ latencyHint: 'playback' });
    } catch {
      ctx = new AudioCtx();
    }
    this.ctx = ctx;

    const isCompact = this.isCompactDevice();

    // Master Safety Limiter + Volume (extra headroom on mobile speakers)
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = isCompact ? -20 : -17;
    compressor.knee.value = 24;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.015;
    compressor.release.value = 0.25;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0;
    this.masterGain = masterGain;

    // Hall Convolution Reverb (lighter IR duration on mobile to avoid CPU underruns/crackling)
    const irDuration = isCompact ? 1.35 : 3.2;
    const irBuffer = this.createImpulseResponse(ctx, irDuration, isCompact ? 3.2 : 2.5);

    const convolver = ctx.createConvolver();
    convolver.buffer = irBuffer;
    const reverbGain = ctx.createGain();
    reverbGain.gain.value = isCompact ? 0.36 : 0.52;
    this.reverbSend = convolver;

    convolver.connect(reverbGain);
    reverbGain.connect(compressor);

    // Music Reverb (Strictly routed THROUGH masterGain so MUSIC OFF silences 100% of music & tails)
    const musicConvolver = ctx.createConvolver();
    musicConvolver.buffer = irBuffer;
    const musicReverbGain = ctx.createGain();
    musicReverbGain.gain.value = isCompact ? 0.45 : 0.72;
    this.musicReverbSend = musicConvolver;

    musicConvolver.connect(musicReverbGain);
    musicReverbGain.connect(masterGain);

    // Pre-generate shared thunder rumble noise buffer once cleanly off the scroll hot-path
    const thunderDur = 2.8;
    const thunderLen = Math.floor(ctx.sampleRate * thunderDur);
    const thunderBuf = ctx.createBuffer(1, thunderLen, ctx.sampleRate);
    const thunderData = thunderBuf.getChannelData(0);
    let tLast = 0;
    for (let i = 0; i < thunderLen; i += 1) {
      const white = Math.random() * 2 - 1;
      tLast = (tLast + 0.04 * white) / 1.04;
      const env = Math.pow(1 - i / thunderLen, 1.35) * (0.65 + 0.35 * Math.sin(i * 0.002));
      thunderData[i] = tLast * 3.0 * env;
    }
    this.thunderNoiseBuffer = thunderBuf;

    masterGain.connect(compressor);
    compressor.connect(ctx.destination);

    // 1. Deep Obsidian Sub Drone
    const droneGain = ctx.createGain();
    droneGain.gain.value = 0.08;
    this.droneGain = droneGain;

    const droneLowpass = ctx.createBiquadFilter();
    droneLowpass.type = 'lowpass';
    droneLowpass.frequency.value = 140;

    [NOTES.D1, NOTES.D2].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.65 : 0.28;
      osc.connect(g);
      g.connect(droneLowpass);
      osc.start();
    });

    droneLowpass.connect(droneGain);
    droneGain.connect(masterGain);

    // 2. Dark Orchestral String Pad (Detuned Pairs -> Warm Lowpass)
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 300;
    padFilter.Q.value = 0.9;
    this.padFilter = padFilter;

    const padGain = ctx.createGain();
    padGain.gain.value = 0.001;
    this.padGain = padGain;

    const initialChord = PROGRESSION[0].chord;
    initialChord.forEach((freq) => {
      [-7, 7].forEach((detune) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        osc.frequency.value = freq;
        osc.detune.value = detune;
        const voiceGain = ctx.createGain();
        voiceGain.gain.value = 0.032;
        osc.connect(voiceGain);
        voiceGain.connect(padFilter);
        osc.start();
        this.padVoices.push(osc);
      });
    });

    padFilter.connect(padGain);
    padGain.connect(masterGain);
    padGain.connect(musicConvolver);

    // 3. Storm Rain & Wind Ambience (Muted except during Step 7 Discovery stages)
    const stormSec = 3.2;
    const stormLen = Math.floor(ctx.sampleRate * stormSec);
    const stormBuf = ctx.createBuffer(1, stormLen, ctx.sampleRate);
    const stormData = stormBuf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < stormLen; i += 1) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      // Blend pink body with fine droplet crispness
      stormData[i] = (b0 + b1 + b2 + white * 0.14) * 0.34;
    }

    const rainSrc = ctx.createBufferSource();
    rainSrc.buffer = stormBuf;
    rainSrc.loop = true;

    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1100;
    rainFilter.Q.value = 0.65;
    this.rainFilter = rainFilter;

    const rainGain = ctx.createGain();
    rainGain.gain.value = 0;
    this.rainGain = rainGain;

    rainSrc.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(masterGain);
    rainGain.connect(musicConvolver);
    rainSrc.start();

    const windSrc = ctx.createBufferSource();
    windSrc.buffer = stormBuf;
    windSrc.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value = 320;
    windFilter.Q.value = 2.4;

    const windLfo = ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.value = 0.14;
    const windLfoGain = ctx.createGain();
    windLfoGain.gain.value = 95;
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    windLfo.start();

    const windGain = ctx.createGain();
    windGain.gain.value = 0;
    this.windGain = windGain;

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(masterGain);
    windSrc.start();

    // 4. Rushing Floodwater & Wave Surge Generator (Active only in Step 7 Storm)
    const floodSrc = ctx.createBufferSource();
    floodSrc.buffer = stormBuf;
    floodSrc.loop = true;

    const floodFilter = ctx.createBiquadFilter();
    floodFilter.type = 'lowpass';
    floodFilter.frequency.value = 230;
    floodFilter.Q.value = 1.1;

    const floodLfo = ctx.createOscillator();
    floodLfo.type = 'sine';
    floodLfo.frequency.value = 0.22;
    const floodLfoGain = ctx.createGain();
    floodLfoGain.gain.value = 75;
    floodLfo.connect(floodLfoGain);
    floodLfoGain.connect(floodFilter.frequency);
    floodLfo.start();

    const floodGain = ctx.createGain();
    floodGain.gain.value = 0;
    this.floodGain = floodGain;

    floodSrc.connect(floodFilter);
    floodFilter.connect(floodGain);
    floodGain.connect(masterGain);
    floodGain.connect(musicConvolver);
    floodSrc.start();

    return true;
  }

  playPianoNote(freq, velocity = 0.14, duration = 4.2) {
    if (!this.ctx || !this.isEnabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastPianoAt < 85) return;
    this.lastPianoAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.025);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.36, now + 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(1450, now);
    toneFilter.frequency.exponentialRampToValueAtTime(420, now + duration * 0.7);

    // Felt piano body (sine fundamental + warm soft triangle overtone)
    const oscMain = ctx.createOscillator();
    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, now);

    const oscWarm = ctx.createOscillator();
    oscWarm.type = 'triangle';
    oscWarm.frequency.setValueAtTime(freq * 2, now);
    const warmGain = ctx.createGain();
    warmGain.gain.value = 0.14;

    oscMain.connect(toneFilter);
    oscWarm.connect(warmGain);
    warmGain.connect(toneFilter);

    toneFilter.connect(noteGain);
    noteGain.connect(this.masterGain);
    noteGain.connect(this.musicReverbSend);

    oscMain.start(now);
    oscWarm.start(now);
    oscMain.stop(now + duration + 0.05);
    oscWarm.stop(now + duration + 0.05);
  }

  playSciFiShimmer(freq, velocity = 0.05, duration = 3.5) {
    if (!this.ctx || !this.isEnabled) return;
    const nowMs = performance.now();
    if (nowMs - this.lastShimmerAt < 220) return;
    this.lastShimmerAt = nowMs;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.006, now + duration);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(velocity, now + 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(g);
    g.connect(this.musicReverbSend);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  /**
   * Subtle, cinematic page-scatter + crystalline chime when a visitor pops a book.
   * Works independently on explicit click interaction without forcing background music ON.
   */
  async playBookPopSound(pitchIndex = 0) {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      // Soft airy page-ash scatter (short bandpass-filtered noise)
      const bufferSize = Math.floor(ctx.sampleRate * 0.26);
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 1.8);
      }

      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuffer;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.setValueAtTime(1400, now);
      noiseFilter.frequency.exponentialRampToValueAtTime(420, now + 0.25);
      noiseFilter.Q.value = 1.4;

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.001, now);
      noiseGain.gain.linearRampToValueAtTime(0.11, now + 0.02);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      noiseSrc.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.reverbSend);
      noiseSrc.start(now);

      // Delicate harmonic chime in D minor
      const chimeNotes = [NOTES.D5, NOTES.E5, NOTES.A4, NOTES.C5, NOTES.A5];
      const freq = chimeNotes[pitchIndex % chimeNotes.length];

      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.008, now + 0.35);

      const chimeGain = ctx.createGain();
      chimeGain.gain.setValueAtTime(0.0001, now);
      chimeGain.gain.linearRampToValueAtTime(0.095, now + 0.015);
      chimeGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

      osc.connect(chimeGain);
      chimeGain.connect(this.reverbSend);
      osc.start(now);
      osc.stop(now + 1.4);
    } catch {
      // Safe fallback if browser restricts Web Audio
    }
  }

  /**
   * Vintage CRT television switching sound effect (mechanical switch click,
   * brief analog static hiss, and warm tube flyback sweep). Only triggered on click.
   */
  async playRetroTVSwitchSound() {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      // 1. Mechanical power switch clack
      const clickBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate);
      const clickData = clickBuf.getChannelData(0);
      for (let i = 0; i < clickData.length; i += 1) {
        clickData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / clickData.length, 4);
      }
      const clickSrc = ctx.createBufferSource();
      clickSrc.buffer = clickBuf;
      const clickFilter = ctx.createBiquadFilter();
      clickFilter.type = 'bandpass';
      clickFilter.frequency.value = 1850;
      const clickGain = ctx.createGain();
      clickGain.gain.value = 0.22;
      clickSrc.connect(clickFilter);
      clickFilter.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickSrc.start(now);

      // 2. Brief analog TV static burst
      const staticLen = Math.floor(ctx.sampleRate * 0.95);
      const staticBuf = ctx.createBuffer(1, staticLen, ctx.sampleRate);
      const staticData = staticBuf.getChannelData(0);
      for (let i = 0; i < staticLen; i += 1) {
        staticData[i] = Math.random() * 2 - 1;
      }
      const staticSrc = ctx.createBufferSource();
      staticSrc.buffer = staticBuf;
      const staticFilter = ctx.createBiquadFilter();
      staticFilter.type = 'bandpass';
      staticFilter.frequency.setValueAtTime(2200, now + 0.04);
      staticFilter.frequency.exponentialRampToValueAtTime(650, now + 0.95);
      staticFilter.Q.value = 0.7;

      const staticGain = ctx.createGain();
      staticGain.gain.setValueAtTime(0.0001, now);
      staticGain.gain.linearRampToValueAtTime(0.075, now + 0.06);
      staticGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

      staticSrc.connect(staticFilter);
      staticFilter.connect(staticGain);
      staticGain.connect(this.reverbSend);
      staticGain.connect(ctx.destination);
      staticSrc.start(now + 0.03);

      // 3. CRT tube warm-up sweep & low hum
      const flyOsc = ctx.createOscillator();
      flyOsc.type = 'sine';
      flyOsc.frequency.setValueAtTime(280, now + 0.05);
      flyOsc.frequency.exponentialRampToValueAtTime(1650, now + 0.45);
      const flyGain = ctx.createGain();
      flyGain.gain.setValueAtTime(0.0001, now + 0.05);
      flyGain.gain.linearRampToValueAtTime(0.03, now + 0.18);
      flyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
      flyOsc.connect(flyGain);
      flyGain.connect(this.reverbSend);
      flyOsc.start(now + 0.05);
      flyOsc.stop(now + 0.8);

      const humOsc = ctx.createOscillator();
      humOsc.type = 'triangle';
      humOsc.frequency.value = 60;
      const humGain = ctx.createGain();
      humGain.gain.setValueAtTime(0.0001, now + 0.08);
      humGain.gain.linearRampToValueAtTime(0.045, now + 0.35);
      humGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
      humOsc.connect(humGain);
      humGain.connect(ctx.destination);
      humOsc.start(now + 0.08);
      humOsc.stop(now + 1.7);
    } catch {
      // Safe fallback if browser restricts Web Audio
    }
  }

  /**
   * Old-TV lost-signal + archival deletion sound effect:
   * switch click -> flickering analog TV static -> descending CRT flyback signal drop.
   */
  async playHistoryDeletionSound() {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      // 1. Crisp old-TV switch relay click
      const clickBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.035), ctx.sampleRate);
      const clickData = clickBuf.getChannelData(0);
      for (let i = 0; i < clickData.length; i += 1) {
        clickData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / clickData.length, 3.5);
      }
      const clickSrc = ctx.createBufferSource();
      clickSrc.buffer = clickBuf;
      const clickFilter = ctx.createBiquadFilter();
      clickFilter.type = 'bandpass';
      clickFilter.frequency.value = 1650;
      const clickGain = ctx.createGain();
      clickGain.gain.value = 0.16;
      clickSrc.connect(clickFilter);
      clickFilter.connect(clickGain);
      clickGain.connect(ctx.destination);
      clickSrc.start(now);

      // 2. Old-TV analog static snow burst with brief signal-loss flutter
      const hissLen = Math.floor(ctx.sampleRate * 1.45);
      const hissBuf = ctx.createBuffer(1, hissLen, ctx.sampleRate);
      const hissData = hissBuf.getChannelData(0);
      for (let i = 0; i < hissLen; i += 1) {
        const t = i / ctx.sampleRate;
        // Subtle 14Hz horizontal-sync stutter in the static
        const flutter = 0.72 + 0.28 * Math.sin(t * Math.PI * 2 * 14);
        hissData[i] = (Math.random() * 2 - 1) * flutter;
      }
      const hissSrc = ctx.createBufferSource();
      hissSrc.buffer = hissBuf;
      const hissFilter = ctx.createBiquadFilter();
      hissFilter.type = 'bandpass';
      hissFilter.frequency.setValueAtTime(2400, now + 0.03);
      hissFilter.frequency.exponentialRampToValueAtTime(520, now + 1.45);
      hissFilter.Q.value = 0.85;

      const hissGain = ctx.createGain();
      hissGain.gain.setValueAtTime(0.0001, now + 0.03);
      hissGain.gain.linearRampToValueAtTime(0.068, now + 0.1);
      hissGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.45);

      hissSrc.connect(hissFilter);
      hissFilter.connect(hissGain);
      hissGain.connect(this.reverbSend);
      hissGain.connect(ctx.destination);
      hissSrc.start(now + 0.03);

      // 3. CRT flyback & old recording signal-loss drop
      const dropOsc = ctx.createOscillator();
      dropOsc.type = 'sawtooth';
      dropOsc.frequency.setValueAtTime(1450, now + 0.04);
      dropOsc.frequency.exponentialRampToValueAtTime(68, now + 1.55);

      const dropFilter = ctx.createBiquadFilter();
      dropFilter.type = 'lowpass';
      dropFilter.frequency.setValueAtTime(1400, now + 0.04);
      dropFilter.frequency.exponentialRampToValueAtTime(180, now + 1.55);

      const dropGain = ctx.createGain();
      dropGain.gain.setValueAtTime(0.0001, now + 0.04);
      dropGain.gain.linearRampToValueAtTime(0.045, now + 0.12);
      dropGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

      dropOsc.connect(dropFilter);
      dropFilter.connect(dropGain);
      dropGain.connect(this.reverbSend);
      dropOsc.start(now + 0.04);
      dropOsc.stop(now + 1.7);

      // 4. Low CRT 60Hz tube hum fading out
      const humOsc = ctx.createOscillator();
      humOsc.type = 'triangle';
      humOsc.frequency.value = 60;
      const humGain = ctx.createGain();
      humGain.gain.setValueAtTime(0.0001, now + 0.06);
      humGain.gain.linearRampToValueAtTime(0.04, now + 0.25);
      humGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
      humOsc.connect(humGain);
      humGain.connect(ctx.destination);
      humOsc.start(now + 0.06);
      humOsc.stop(now + 1.7);
    } catch {
      // Safe fallback if browser restricts Web Audio
    }
  }

  /**
   * "Forgetting" sound effect when a language is clicked:
   * a spoken-word pitch slip downward + dizzying beating halo shimmer + fading whisper breath.
   */
  async playLanguageFadeSound(pitchIndex = 0) {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      const scale = [NOTES.E4, NOTES.F4, NOTES.A4, NOTES.D4, NOTES.C5, NOTES.Bb4, NOTES.G4, NOTES.D5];
      const baseFreq = scale[pitchIndex % scale.length];

      // 1. Memory-slip downward pitch bend (warm voice-like sine losing recall)
      const oscMain = ctx.createOscillator();
      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(baseFreq, now);
      oscMain.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 1.55);

      const gMain = ctx.createGain();
      gMain.gain.setValueAtTime(0.0001, now);
      gMain.gain.linearRampToValueAtTime(0.095, now + 0.05);
      gMain.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);

      oscMain.connect(gMain);
      gMain.connect(this.reverbSend);
      gMain.connect(ctx.destination);
      oscMain.start(now);
      oscMain.stop(now + 1.7);

      // 2. Subtle circling / dizzying memory-halo shimmer (beating harmonic pair)
      [-6, 6].forEach((offsetHz) => {
        const ringOsc = ctx.createOscillator();
        ringOsc.type = 'triangle';
        ringOsc.frequency.setValueAtTime(baseFreq * 2 + offsetHz, now + 0.04);
        ringOsc.frequency.exponentialRampToValueAtTime(baseFreq * 1.65, now + 1.35);

        const ringFilter = ctx.createBiquadFilter();
        ringFilter.type = 'lowpass';
        ringFilter.frequency.value = 1100;

        const ringGain = ctx.createGain();
        ringGain.gain.setValueAtTime(0.0001, now + 0.04);
        ringGain.gain.linearRampToValueAtTime(0.032, now + 0.22);
        ringGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

        ringOsc.connect(ringFilter);
        ringFilter.connect(ringGain);
        ringGain.connect(this.reverbSend);
        ringOsc.start(now + 0.04);
        ringOsc.stop(now + 1.45);
      });

      // 3. Soft fading breath / erased word whisper
      const len = Math.floor(ctx.sampleRate * 0.62);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.6);
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1150, now);
      filter.frequency.exponentialRampToValueAtTime(310, now + 0.58);
      filter.Q.value = 1.8;

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.06, now + 0.06);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.62);

      noiseSrc.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.reverbSend);
      noiseSrc.start(now);
    } catch {
      // Safe fallback
    }
  }

  /**
   * Abandoned science laboratory collapse SFX:
   * crystalline instrument ping -> downward server/relay power-down sweep -> quiet spark hiss.
   */
  async playScienceCollapseSound(nodeIndex = 0) {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      const tones = [NOTES.E5, NOTES.D5, NOTES.A4, NOTES.F4, NOTES.C5];
      const pingFreq = tones[nodeIndex % tones.length];

      // 1. Hollow holographic terminal ping
      const pingOsc = ctx.createOscillator();
      pingOsc.type = 'sine';
      pingOsc.frequency.setValueAtTime(pingFreq, now);
      pingOsc.frequency.exponentialRampToValueAtTime(pingFreq * 0.48, now + 0.72);

      const pingGain = ctx.createGain();
      pingGain.gain.setValueAtTime(0.0001, now);
      pingGain.gain.linearRampToValueAtTime(0.085, now + 0.018);
      pingGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.78);

      pingOsc.connect(pingGain);
      pingGain.connect(this.reverbSend);
      pingGain.connect(ctx.destination);
      pingOsc.start(now);
      pingOsc.stop(now + 0.82);

      // 2. Low power-down server/machinery hum drop
      const powerOsc = ctx.createOscillator();
      powerOsc.type = 'triangle';
      powerOsc.frequency.setValueAtTime(145, now + 0.03);
      powerOsc.frequency.exponentialRampToValueAtTime(38, now + 0.92);

      const powerFilter = ctx.createBiquadFilter();
      powerFilter.type = 'lowpass';
      powerFilter.frequency.value = 320;

      const powerGain = ctx.createGain();
      powerGain.gain.setValueAtTime(0.0001, now + 0.03);
      powerGain.gain.linearRampToValueAtTime(0.095, now + 0.12);
      powerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.96);

      powerOsc.connect(powerFilter);
      powerFilter.connect(powerGain);
      powerGain.connect(this.reverbSend);
      powerOsc.start(now + 0.03);
      powerOsc.stop(now + 1.0);

      // 3. Subtle electrical spark / circuit disconnect tick
      const sparkLen = Math.floor(ctx.sampleRate * 0.14);
      const sparkBuf = ctx.createBuffer(1, sparkLen, ctx.sampleRate);
      const sparkData = sparkBuf.getChannelData(0);
      for (let i = 0; i < sparkLen; i += 1) {
        sparkData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / sparkLen, 2.5);
      }
      const sparkSrc = ctx.createBufferSource();
      sparkSrc.buffer = sparkBuf;
      const sparkFilter = ctx.createBiquadFilter();
      sparkFilter.type = 'bandpass';
      sparkFilter.frequency.value = 2600;
      sparkFilter.Q.value = 2.0;

      const sparkGain = ctx.createGain();
      sparkGain.gain.value = 0.055;
      sparkSrc.connect(sparkFilter);
      sparkFilter.connect(sparkGain);
      sparkGain.connect(this.reverbSend);
      sparkSrc.start(now + 0.04);
    } catch {
      // Safe fallback
    }
  }

  /**
   * Scientific archive inspection error SFX:
   * descending dissonant dual-pulse + brief CRT data fracture buzz.
   */
  async playScienceErrorSound() {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      // Two descending glitch/error pulses (subtle, cinematic)
      [0, 0.19].forEach((offset, i) => {
        const osc = ctx.createOscillator();
        osc.type = 'sawtooth';
        const startHz = i === 0 ? 310 : 220;
        osc.frequency.setValueAtTime(startHz, now + offset);
        osc.frequency.exponentialRampToValueAtTime(startHz * 0.62, now + offset + 0.14);

        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.value = 820;

        const gain = ctx.createGain();
        gain.gain.setValueAtTime(0.0001, now + offset);
        gain.gain.linearRampToValueAtTime(0.055, now + offset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.16);

        osc.connect(filt);
        filt.connect(gain);
        gain.connect(this.reverbSend);
        gain.connect(ctx.destination);
        osc.start(now + offset);
        osc.stop(now + offset + 0.18);
      });

      // Short digital fracture static burst
      const len = Math.floor(ctx.sampleRate * 0.22);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1750;
      filter.Q.value = 1.6;

      const nGain = ctx.createGain();
      nGain.gain.value = 0.055;
      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.reverbSend);
      src.start(now + 0.04);
    } catch {
      // Safe fallback
    }
  }

  /**
   * Distant & rolling thunderstorm rumble triggered on lightning flashes
   * when visitor audio is enabled.
   */
  async playThunderSound(intensity = 0.85) {
    if (!this.isAvailable || !this.isEnabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastThunderAt < 1800) return;
    this.lastThunderAt = nowMs;

    try {
      await this.ensureResumed();
      const ctx = this.ctx;
      const now = ctx.currentTime;
      const isCompact = this.isCompactDevice();

      // Fade any previous active thunder rumble before playing next so speakers don't clip
      if (this.activeThunderGain) {
        try {
          this.activeThunderGain.gain.cancelScheduledValues(now);
          this.activeThunderGain.gain.setTargetAtTime(0.0001, now, 0.06);
        } catch {
          // Ignore already disconnected node
        }
      }

      const dur = 2.8;
      const src = ctx.createBufferSource();
      src.buffer = this.thunderNoiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(220 * intensity + 85, now);
      filter.frequency.exponentialRampToValueAtTime(52, now + 2.4);

      const peakGain = (isCompact ? 0.19 : 0.25) * Math.min(1.15, intensity);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      this.activeThunderGain = gain;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      gain.connect(this.musicReverbSend);
      src.start(now);
    } catch {
      // Safe fallback
    }
  }

  /**
   * Loud heavy thunderstorm crack + deep sub-bass floodwater boom.
   */
  async playBuildingCollapseSound() {
    if (!this.isAvailable || !this.isEnabled || !this.ctx || !this.masterGain) return;
    try {
      const ctx = this.ctx;
      const now = ctx.currentTime;

      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(68, now);
      sub.frequency.exponentialRampToValueAtTime(24, now + 1.4);

      const gSub = ctx.createGain();
      gSub.gain.setValueAtTime(0.0001, now);
      gSub.gain.linearRampToValueAtTime(0.32, now + 0.06);
      gSub.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

      sub.connect(gSub);
      gSub.connect(this.masterGain);
      sub.start(now);
      sub.stop(now + 1.55);

      // Splash burst
      const len = Math.floor(ctx.sampleRate * 1.1);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.setValueAtTime(750, now);
      filt.frequency.exponentialRampToValueAtTime(220, now + 1.0);
      const gSplash = ctx.createGain();
      gSplash.gain.value = 0.2;
      src.connect(filt);
      filt.connect(gSplash);
      gSplash.connect(this.masterGain);
      src.start(now);
    } catch {
      // Safe fallback
    }
  }

  /**
   * Massive oak doors unsealing + surging light threshold resonance.
   */
  async playDoorPortalSound() {
    if (!this.isAvailable || !this.isEnabled || !this.ctx || !this.masterGain) return;
    const nowMs = performance.now();
    if (nowMs - this.lastDoorPortalAt < 1100) return;
    this.lastDoorPortalAt = nowMs;

    try {
      await this.ensureResumed();
      const ctx = this.ctx;
      const now = ctx.currentTime;

      [NOTES.D2, NOTES.D3, NOTES.A3, NOTES.D4].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        osc.type = idx === 0 ? 'sawtooth' : 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.02, now + 1.8);

        const filt = ctx.createBiquadFilter();
        filt.type = 'lowpass';
        filt.frequency.setValueAtTime(320, now);
        filt.frequency.exponentialRampToValueAtTime(2200, now + 1.4);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.14 : 0.08, now + 0.25);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.0);

        osc.connect(filt);
        filt.connect(g);
        g.connect(this.masterGain);
        g.connect(this.musicReverbSend);
        osc.start(now);
        osc.stop(now + 2.1);
      });
    } catch {
      // Safe fallback
    }
  }

  /**
   * Step 8 Memory Restoration SFX:
   * soft turning-page paper flutter + warm ascending golden harmonic chimes.
   */
  async playLibraryRestoreSound() {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      // Soft parchment page flutter
      const len = Math.floor(ctx.sampleRate * 0.28);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.45;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 1450;
      filt.Q.value = 1.2;
      const nGain = ctx.createGain();
      nGain.gain.value = 0.085;
      src.connect(filt);
      filt.connect(nGain);
      nGain.connect(this.reverbSend);
      src.start(now);

      // Ascending happy major-key memory restoration harp/chime arpeggio (D major 9)
      const chimes = [NOTES.D4, NOTES.Fs4, NOTES.A4, NOTES.D5, NOTES.Fs5, NOTES.A5];
      chimes.forEach((freq, i) => {
        const t = now + 0.08 + i * 0.16;
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t);

        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.075, t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);

        osc.connect(g);
        g.connect(this.reverbSend);
        g.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 2.2);
      });
    } catch {
      // Safe fallback
    }
  }

  /**
   * Subtle page-turn rustle inside the Library Archive folio.
   */
  async playLibraryPageSound() {
    if (!this.isAvailable) return;
    try {
      if (!this.ctx) {
        this.initGraph();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      const ctx = this.ctx;
      const now = ctx.currentTime;

      const len = Math.floor(ctx.sampleRate * 0.2);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i += 1) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.5) * 0.4;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filt = ctx.createBiquadFilter();
      filt.type = 'bandpass';
      filt.frequency.value = 1280;
      const g = ctx.createGain();
      g.gain.value = 0.065;
      src.connect(filt);
      filt.connect(g);
      g.connect(this.reverbSend);
      src.start(now);
    } catch {
      // Safe fallback
    }
  }

  triggerBurstSwell() {
    if (!this.ctx || !this.isEnabled) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 1. Deep cinematic sub-impact (controlled & smooth)
    const subOsc = ctx.createOscillator();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(78, now);
    subOsc.frequency.exponentialRampToValueAtTime(32, now + 1.5);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.0001, now);
    subGain.gain.linearRampToValueAtTime(0.24, now + 0.08);
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

    subOsc.connect(subGain);
    subGain.connect(this.masterGain);
    subGain.connect(this.musicReverbSend);
    subOsc.start(now);
    subOsc.stop(now + 2.5);

    // 2. Dramatic orchestral swell & high harmonic bloom
    if (this.padFilter && this.padGain) {
      this.padFilter.frequency.cancelScheduledValues(now);
      this.padFilter.frequency.setTargetAtTime(1400, now, 0.35);
      this.padGain.gain.cancelScheduledValues(now);
      this.padGain.gain.setTargetAtTime(0.24, now, 0.3);
    }

    this.playPianoNote(NOTES.D3, 0.14, 5.2);
    this.playPianoNote(NOTES.A4, 0.13, 4.8);
    this.playSciFiShimmer(NOTES.E5, 0.045, 4.2);
    this.playSciFiShimmer(NOTES.A5, 0.032, 4.6);
  }

  retunePadToChord(chordIdx) {
    if (!this.ctx || !this.padVoices.length) return;
    const now = this.ctx.currentTime;
    const chord = PROGRESSION[chordIdx % PROGRESSION.length].chord;
    this.padVoices.forEach((osc, i) => {
      const freq = chord[Math.floor(i / 2) % chord.length];
      osc.frequency.setTargetAtTime(freq, now, 1.2);
    });
  }

  retunePadToCustomChord(chordFreqs) {
    if (!this.ctx || !this.padVoices.length || !chordFreqs.length) return;
    const now = this.ctx.currentTime;
    this.padVoices.forEach((osc, i) => {
      const freq = chordFreqs[Math.floor(i / 2) % chordFreqs.length];
      osc.frequency.setTargetAtTime(freq, now, 0.75);
    });
  }

  applyStageAtmosphere(stage) {
    if (!this.ctx || !this.padFilter || !this.padGain || !this.droneGain) return;
    const now = this.ctx.currentTime;
    const nowMs = performance.now();
    const isCompact = this.isCompactDevice();
    const stormScale = isCompact ? 0.64 : 1;

    this.clearStageTimers();

    if (stage !== 'library-sanctuary') {
      this.clearHappyTimers();
    } else if (typeof window !== 'undefined' && window.location.pathname !== '/collections') {
      return;
    }

    const allowCue = this.isEnabled && nowMs - this.lastStageCueAt >= 260;
    if (allowCue) {
      this.lastStageCueAt = nowMs;
    }

    const isDiscovery = typeof stage === 'string' && stage.startsWith('discovery-');
    if (!isDiscovery && this.rainGain && this.windGain && this.floodGain) {
      this.rainGain.gain.setTargetAtTime(0, now, 0.55);
      this.windGain.gain.setTargetAtTime(0, now, 0.55);
      this.floodGain.gain.setTargetAtTime(0, now, 0.55);
      if (this.isEnabled && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(isCompact ? 0.34 : 0.38, now, 0.75);
      }
    }

    if (stage === 'opening') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.08, now, 0.8);
      this.padGain.gain.setTargetAtTime(0.02, now, 0.9);
      this.padFilter.frequency.setTargetAtTime(260, now, 0.9);
    } else if (stage === 'silhouette') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.11, now, 0.8);
      this.padGain.gain.setTargetAtTime(0.09, now, 1.0);
      this.padFilter.frequency.setTargetAtTime(420, now, 1.0);
      if (this.isEnabled) {
        this.playPianoNote(NOTES.D4, 0.09, 4.5);
      }
    } else if (stage === 'flowing') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.14, now, 1.2);
      this.padGain.gain.setTargetAtTime(0.16, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(980, now, 2.2);
    } else if (stage === 'burst') {
      this.retunePadToChord(0);
      this.triggerBurstSwell();
    } else if (stage === 'themes') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.12, now, 1.0);
      this.padGain.gain.setTargetAtTime(0.15, now, 1.2);
      this.padFilter.frequency.setTargetAtTime(760, now, 1.4);
    } else if (stage === 'title') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.1, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.12, now, 1.4);
      this.padFilter.frequency.setTargetAtTime(540, now, 1.6);
      if (allowCue) {
        this.playPianoNote(NOTES.D3, 0.11, 5.5);
        this.stageTimers.push(
          window.setTimeout(() => {
            if (this.stage === 'title' && this.isEnabled) {
              this.playPianoNote(NOTES.E4, 0.09, 5.0);
            }
          }, 320),
          window.setTimeout(() => {
            if (this.stage === 'title' && this.isEnabled) {
              this.playPianoNote(NOTES.A4, 0.1, 5.4);
            }
          }, 680)
        );
      }
    } else if (stage === 'books-abundant') {
      this.retunePadToChord(1);
      this.droneGain.gain.setTargetAtTime(0.095, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.115, now, 1.4);
      this.padFilter.frequency.setTargetAtTime(520, now, 1.5);
    } else if (stage === 'books-fading') {
      this.retunePadToChord(2);
      this.droneGain.gain.setTargetAtTime(0.085, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.085, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(380, now, 1.5);
      if (allowCue) {
        this.playPianoNote(NOTES.Bb4, 0.08, 4.8);
      }
    } else if (stage === 'books-silence') {
      this.retunePadToChord(3);
      this.droneGain.gain.setTargetAtTime(0.07, now, 1.6);
      this.padGain.gain.setTargetAtTime(0.04, now, 1.6);
      this.padFilter.frequency.setTargetAtTime(240, now, 1.6);
      if (allowCue) {
        this.playSciFiShimmer(NOTES.A5, 0.02, 4.4);
      }
    } else if (stage === 'history-memories') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.09, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.11, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(480, now, 1.5);
      if (allowCue) {
        this.playPianoNote(NOTES.A3, 0.085, 5.0);
      }
    } else if (stage === 'history-fading') {
      this.retunePadToChord(2);
      this.droneGain.gain.setTargetAtTime(0.08, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.075, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(340, now, 1.6);
    } else if (stage === 'history-forgotten') {
      this.retunePadToChord(3);
      this.droneGain.gain.setTargetAtTime(0.065, now, 1.6);
      this.padGain.gain.setTargetAtTime(0.035, now, 1.6);
      this.padFilter.frequency.setTargetAtTime(210, now, 1.8);
      if (allowCue) {
        this.playSciFiShimmer(NOTES.E5, 0.018, 4.8);
      }
    } else if (stage === 'lang-abundant') {
      this.retunePadToChord(1);
      this.droneGain.gain.setTargetAtTime(0.09, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.11, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(510, now, 1.5);
    } else if (stage === 'lang-fading') {
      this.retunePadToChord(2);
      this.droneGain.gain.setTargetAtTime(0.08, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.075, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(360, now, 1.6);
    } else if (stage === 'lang-silence') {
      this.retunePadToChord(3);
      this.droneGain.gain.setTargetAtTime(0.06, now, 1.6);
      this.padGain.gain.setTargetAtTime(0.03, now, 1.7);
      this.padFilter.frequency.setTargetAtTime(190, now, 1.8);
    } else if (stage === 'science-active') {
      this.retunePadToChord(0);
      this.droneGain.gain.setTargetAtTime(0.1, now, 1.3);
      this.padGain.gain.setTargetAtTime(0.125, now, 1.4);
      this.padFilter.frequency.setTargetAtTime(590, now, 1.4);
      if (allowCue) {
        this.playSciFiShimmer(NOTES.E5, 0.024, 4.0);
      }
    } else if (stage === 'science-collapse') {
      this.retunePadToChord(2);
      this.droneGain.gain.setTargetAtTime(0.085, now, 1.4);
      this.padGain.gain.setTargetAtTime(0.075, now, 1.5);
      this.padFilter.frequency.setTargetAtTime(330, now, 1.5);
    } else if (stage === 'science-signal') {
      this.retunePadToChord(3);
      this.droneGain.gain.setTargetAtTime(0.055, now, 1.7);
      this.padGain.gain.setTargetAtTime(0.025, now, 1.8);
      this.padFilter.frequency.setTargetAtTime(175, now, 1.8);
      if (allowCue) {
        this.playSciFiShimmer(NOTES.D4, 0.02, 5.0);
      }
    } else if (stage === 'discovery-flood') {
      // STOP previous soft melodic music & sub-drone completely; bring up storm cleanly scaled for device
      this.droneGain.gain.setTargetAtTime(0, now, 0.45);
      this.padGain.gain.setTargetAtTime(0, now, 0.45);
      if (this.isEnabled && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(isCompact ? 0.48 : 0.6, now, 0.8);
      }
      if (this.rainGain && this.rainFilter && this.windGain && this.floodGain) {
        this.rainGain.gain.setTargetAtTime(0.4 * stormScale, now, 0.75);
        this.rainFilter.frequency.setTargetAtTime(1240, now, 0.8);
        this.windGain.gain.setTargetAtTime(0.19 * stormScale, now, 0.8);
        this.floodGain.gain.setTargetAtTime(0.36 * stormScale, now, 0.8);
      }
      if (allowCue) {
        this.playThunderSound(1.0);
      }
    } else if (stage === 'discovery-reveal') {
      this.droneGain.gain.setTargetAtTime(0, now, 0.4);
      this.padGain.gain.setTargetAtTime(0, now, 0.4);
      if (this.rainGain && this.rainFilter && this.windGain && this.floodGain) {
        this.rainGain.gain.setTargetAtTime(0.48 * stormScale, now, 0.65);
        this.rainFilter.frequency.setTargetAtTime(1420, now, 0.7);
        this.windGain.gain.setTargetAtTime(0.22 * stormScale, now, 0.7);
        this.floodGain.gain.setTargetAtTime(0.42 * stormScale, now, 0.7);
      }
      if (allowCue) {
        this.playThunderSound(1.1);
      }
    } else if (stage === 'discovery-text') {
      this.droneGain.gain.setTargetAtTime(0, now, 0.35);
      this.padGain.gain.setTargetAtTime(0, now, 0.35);
      if (this.rainGain && this.rainFilter && this.windGain && this.floodGain) {
        this.rainGain.gain.setTargetAtTime(0.46 * stormScale, now, 0.65);
        this.rainFilter.frequency.setTargetAtTime(1360, now, 0.7);
        this.windGain.gain.setTargetAtTime(0.21 * stormScale, now, 0.7);
        this.floodGain.gain.setTargetAtTime(0.38 * stormScale, now, 0.7);
      }
      if (allowCue) {
        this.playThunderSound(1.05);
      }
    } else if (stage === 'discovery-doors') {
      this.droneGain.gain.setTargetAtTime(0, now, 0.35);
      this.padGain.gain.setTargetAtTime(0, now, 0.35);
      if (this.rainGain && this.rainFilter && this.windGain && this.floodGain) {
        this.rainGain.gain.setTargetAtTime(0.36 * stormScale, now, 0.75);
        this.rainFilter.frequency.setTargetAtTime(1080, now, 0.8);
        this.windGain.gain.setTargetAtTime(0.16 * stormScale, now, 0.8);
        this.floodGain.gain.setTargetAtTime(0.28 * stormScale, now, 0.8);
      }
    } else if (stage === 'library-sanctuary') {
      // Stop previous dark minor/storm ambience immediately; transition to joyful, enlightened major-key music
      if (this.rainGain && this.windGain && this.floodGain) {
        this.rainGain.gain.setTargetAtTime(0, now, 0.25);
        this.windGain.gain.setTargetAtTime(0, now, 0.25);
        this.floodGain.gain.setTargetAtTime(0, now, 0.25);
      }
      this.clearHappyTimers();
      this.retunePadToCustomChord(HAPPY_LIBRARY_CHORDS[0]);
      this.droneGain.gain.setTargetAtTime(0.015, now, 0.5);
      this.padGain.gain.setTargetAtTime(0.16, now, 0.9);
      this.padFilter.frequency.setTargetAtTime(980, now, 0.95);
      if (this.isEnabled) {
        [NOTES.D4, NOTES.Fs4, NOTES.A4, NOTES.D5, NOTES.E5].forEach((freq, idx) => {
          const timerId = window.setTimeout(() => {
            if (
              this.stage === 'library-sanctuary' &&
              this.isEnabled &&
              (typeof window === 'undefined' || window.location.pathname === '/collections')
            ) {
              this.playPianoNote(freq, 0.095, 4.6);
            }
          }, idx * 240);
          this.happyArpeggioTimers.push(timerId);
        });
      }
    }
  }

  startPulseLoop() {
    this.stopPulseLoop();
    this.loopTimer = window.setInterval(() => {
      if (!this.isEnabled || !this.ctx || document.hidden) return;

      if (this.stage === 'opening') return;

      if (this.stage === 'silhouette') {
        if (this.stepIndex % 2 === 0) {
          this.playPianoNote(this.stepIndex % 4 === 0 ? NOTES.D4 : NOTES.A3, 0.08, 4.2);
        }
      } else if (this.stage === 'flowing') {
        const risingScale = [NOTES.D4, NOTES.E4, NOTES.F4, NOTES.A4, NOTES.C5];
        const note = risingScale[this.stepIndex % risingScale.length];
        this.playPianoNote(note, 0.105, 3.8);
        if (this.stepIndex % 2 === 1) {
          this.playSciFiShimmer(note * 2, 0.025, 2.8);
        }
      } else if (this.stage === 'burst' || this.stage === 'themes') {
        const currentChord = PROGRESSION[this.chordIndex % PROGRESSION.length];
        const melodyNote = currentChord.melody[this.stepIndex % currentChord.melody.length];
        this.playPianoNote(melodyNote, 0.11, 4.4);
        if (this.stepIndex % 3 === 0) {
          this.chordIndex = (this.chordIndex + 1) % PROGRESSION.length;
          this.retunePadToChord(this.chordIndex);
          this.playSciFiShimmer(melodyNote * 1.5, 0.022, 3.6);
        }
      } else if (this.stage === 'title') {
        const calmNotes = [NOTES.D4, NOTES.A4, NOTES.E4, NOTES.F4];
        if (this.stepIndex % 2 === 0) {
          this.playPianoNote(calmNotes[(this.stepIndex / 2) % calmNotes.length], 0.085, 5.2);
        }
      } else if (this.stage === 'books-abundant') {
        const memoryNotes = [NOTES.D4, NOTES.F4, NOTES.A4, NOTES.E4];
        this.playPianoNote(memoryNotes[this.stepIndex % memoryNotes.length], 0.085, 4.6);
      } else if (this.stage === 'books-fading') {
        const fadingNotes = [NOTES.C5, NOTES.A4, NOTES.F4, NOTES.D4];
        if (this.stepIndex % 2 === 0) {
          this.playPianoNote(fadingNotes[(this.stepIndex / 2) % fadingNotes.length], 0.075, 5.0);
        }
      } else if (this.stage === 'books-silence') {
        if (this.stepIndex % 3 === 0) {
          this.playPianoNote(NOTES.D4, 0.055, 5.6);
        }
      } else if (this.stage === 'history-memories') {
        const eraNotes = [NOTES.D4, NOTES.A3, NOTES.E4, NOTES.F4];
        this.playPianoNote(eraNotes[this.stepIndex % eraNotes.length], 0.08, 4.8);
      } else if (this.stage === 'history-fading') {
        const fadingEra = [NOTES.G4, NOTES.F4, NOTES.D4, NOTES.A3];
        if (this.stepIndex % 2 === 0) {
          this.playPianoNote(fadingEra[(this.stepIndex / 2) % fadingEra.length], 0.068, 5.2);
        }
      } else if (this.stage === 'history-forgotten') {
        if (this.stepIndex % 3 === 0) {
          this.playPianoNote(NOTES.A3, 0.05, 5.8);
        }
      } else if (this.stage === 'lang-abundant') {
        const voiceNotes = [NOTES.E4, NOTES.A4, NOTES.F4, NOTES.D4];
        this.playPianoNote(voiceNotes[this.stepIndex % voiceNotes.length], 0.08, 4.8);
      } else if (this.stage === 'lang-fading') {
        const echoNotes = [NOTES.A4, NOTES.E4, NOTES.D4];
        if (this.stepIndex % 2 === 0) {
          this.playPianoNote(echoNotes[(this.stepIndex / 2) % echoNotes.length], 0.065, 5.2);
        }
      } else if (this.stage === 'lang-silence') {
        if (this.stepIndex % 4 === 0) {
          this.playPianoNote(NOTES.D4, 0.045, 6.0);
        }
      } else if (this.stage === 'science-active') {
        const sciNotes = [NOTES.D4, NOTES.A4, NOTES.C5, NOTES.E4];
        this.playPianoNote(sciNotes[this.stepIndex % sciNotes.length], 0.078, 4.6);
        if (this.stepIndex % 3 === 1) {
          this.playSciFiShimmer(NOTES.A5, 0.018, 3.6);
        }
      } else if (this.stage === 'science-collapse') {
        const dropNotes = [NOTES.G4, NOTES.F4, NOTES.D4, NOTES.A3];
        if (this.stepIndex % 2 === 0) {
          this.playPianoNote(dropNotes[(this.stepIndex / 2) % dropNotes.length], 0.065, 5.2);
        }
      } else if (this.stage === 'science-signal') {
        if (this.stepIndex % 4 === 0) {
          this.playPianoNote(NOTES.D4, 0.042, 6.2);
        } else if (this.stepIndex % 4 === 2) {
          this.playSciFiShimmer(NOTES.E5, 0.014, 3.8);
        }
      } else if (
        this.stage === 'discovery-flood' ||
        this.stage === 'discovery-reveal' ||
        this.stage === 'discovery-text'
      ) {
        if (this.stepIndex % 2 === 1) {
          this.playThunderSound(0.95 + (this.stepIndex % 3) * 0.14);
        }
      } else if (this.stage === 'discovery-doors') {
        if (this.stepIndex % 4 === 0) {
          this.playThunderSound(0.75);
        }
      } else if (
        this.stage === 'library-sanctuary' &&
        (typeof window === 'undefined' || window.location.pathname === '/collections')
      ) {
        // Uplifting bright D-major "gaining knowledge" library melody (only inside /collections)
        const joyNotes = [
          NOTES.D4, NOTES.Fs4, NOTES.A4, NOTES.D5,
          NOTES.B4, NOTES.A4, NOTES.Fs4, NOTES.E4,
          NOTES.G4, NOTES.B4, NOTES.D5, NOTES.Fs5,
          NOTES.E5, NOTES.Cs5, NOTES.A4, NOTES.D5,
        ];
        const note = joyNotes[this.stepIndex % joyNotes.length];
        this.playPianoNote(note, 0.092, 4.8);
        if (this.stepIndex % 4 === 0) {
          this.retunePadToCustomChord(
            HAPPY_LIBRARY_CHORDS[Math.floor(this.stepIndex / 4) % HAPPY_LIBRARY_CHORDS.length]
          );
          this.playSciFiShimmer(note * 2, 0.02, 3.2);
        }
      }

      this.stepIndex += 1;
    }, 1750);
  }

  stopPulseLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  setStoryStage(stage) {
    if (
      stage === 'library-sanctuary' &&
      typeof window !== 'undefined' &&
      window.location.pathname !== '/collections'
    ) {
      return;
    }
    if (this.stage === stage) return;
    this.stage = stage;
    this.stepIndex = 0;
    this.clearStageTimers();
    if (stage !== 'library-sanctuary') {
      this.clearHappyTimers();
    }
    if (this.isEnabled && this.ctx) {
      this.applyStageAtmosphere(stage);
    }
  }

  async enable() {
    if (!this.isAvailable) return false;
    try {
      if (this.fadeTimer) {
        window.clearTimeout(this.fadeTimer);
        this.fadeTimer = null;
      }
      if (!this.ctx) {
        this.initGraph();
      }
      await this.ensureResumed();
      this.isEnabled = true;
      const now = this.ctx.currentTime;
      [
        this.masterGain,
        this.droneGain,
        this.padGain,
        this.rainGain,
        this.windGain,
        this.floodGain,
      ].forEach((gainNode) => {
        if (gainNode) {
          gainNode.gain.cancelScheduledValues(now);
        }
      });
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(this.isCompactDevice() ? 0.34 : 0.38, now + 0.85);

      this.applyStageAtmosphere(this.stage);
      this.startPulseLoop();
      return true;
    } catch {
      this.isEnabled = false;
      return false;
    }
  }

  disable() {
    this.isEnabled = false;
    this.clearHappyTimers();
    this.clearStageTimers();
    this.stopPulseLoop();
    if (!this.ctx || !this.masterGain) return;

    try {
      const now = this.ctx.currentTime;
      const rampEnd = now + 0.12;

      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, rampEnd);

      // Zero every continuous generator so SFX context-resume cannot re-awaken background music
      [this.droneGain, this.padGain, this.rainGain, this.windGain, this.floodGain].forEach(
        (gainNode) => {
          if (!gainNode) return;
          gainNode.gain.cancelScheduledValues(now);
          gainNode.gain.setValueAtTime(gainNode.gain.value, now);
          gainNode.gain.linearRampToValueAtTime(0, rampEnd);
        }
      );

      this.fadeTimer = window.setTimeout(() => {
        if (!this.isEnabled && this.ctx && this.ctx.state === 'running') {
          this.ctx.suspend().catch(() => {});
        }
      }, 150);
    } catch {
      // Safe fallback if browser blocks suspend
    }
  }

  dispose() {
    this.disable();
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const cinematicScore = new CinematicScoreEngine();
