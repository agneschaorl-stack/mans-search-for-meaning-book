/**
 * ChamberMusicEngine — Synthesized Classical Piano, Cello & Strings
 * Crafted specifically for "活出意義來 · Man's Search for Meaning" Book Club Edition.
 * Pure Web Audio API with procedural wooden-hall convolution reverb and felt-piano modeling.
 */
class ChamberMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.reverbNode = null;
    this.reverbGain = null;
    this.dryGain = null;
    this.isPlaying = false;
    this.volume = 0.65;
    this.sfxEnabled = true;
    this.currentTrackIndex = 0;
    this.schedulerTimer = null;
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.activeNodes = new Set();
    this.autoCycle = true;
    this.cyclesPerTrack = 2; // 2 full 8-bar movements (~68-76s) before seamlessly advancing
    this.onTrackChange = null;

    // MIDI note to frequency helper
    this.mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

    // Three curated classical/neo-classical pieces matching the book's emotional arc
    this.tracks = [
      {
        id: 'vienna-dusk',
        title: '維也納黃昏',
        subtitle: '柔音鋼琴獨奏 · D小調',
        tempo: 56, // Slow contemplative ballad
        instrument: 'piano-solo',
        // Progression: Dm9 -> Bbmaj7 -> Fmaj7 -> Csus4/C -> Gm9 -> Dm/F -> Asus4 -> A7b9
        bars: [
          { bass: 38, chord: [50, 57, 60, 64, 65], melody: [74, null, 72, 69, null, 67, 65, null] },
          { bass: 46, chord: [50, 53, 57, 62, 65], melody: [69, null, 70, 74, null, 72, 70, 69] },
          { bass: 41, chord: [48, 53, 57, 60, 64], melody: [72, null, null, 69, 67, null, 65, null] },
          { bass: 36, chord: [48, 55, 58, 60, 64], melody: [67, null, 69, 72, null, 70, 69, 67] },
          { bass: 43, chord: [50, 55, 58, 62, 65], melody: [65, null, 67, 70, null, 74, 72, null] },
          { bass: 41, chord: [50, 57, 62, 65, 69], melody: [77, null, 76, 74, null, 72, 69, null] },
          { bass: 45, chord: [52, 57, 62, 64, 69], melody: [69, null, 71, 72, null, 71, 69, 67] },
          { bass: 45, chord: [52, 55, 61, 64, 67], melody: [69, null, 67, 65, 64, null, null, null] },
        ]
      },
      {
        id: 'winter-light',
        title: '冬日微光',
        subtitle: '大提琴與鋼琴 · G小調',
        tempo: 50,
        instrument: 'cello-piano',
        // Progression: Gm9 -> Ebmaj7 -> Bbmaj7 -> F6 -> Cm9 -> Gm/Bb -> Dsus4 -> D7
        bars: [
          { bass: 43, chord: [50, 55, 58, 62], cello: [55, 58, 62, 60], melody: [74, null, null, 70, null, 69, 67, null] },
          { bass: 39, chord: [46, 51, 55, 62], cello: [58, 55, 51, 55], melody: [70, null, 72, 74, null, 75, 74, null] },
          { bass: 46, chord: [50, 53, 58, 62], cello: [58, 62, 65, 62], melody: [77, null, 74, 70, null, 72, 70, null] },
          { bass: 41, chord: [48, 53, 57, 62], cello: [57, 53, 57, 60], melody: [69, null, null, 72, 74, null, 72, null] },
          { bass: 48, chord: [55, 58, 62, 63], cello: [60, 63, 62, 58], melody: [75, null, 74, 72, null, 70, 67, null] },
          { bass: 46, chord: [50, 55, 58, 62], cello: [58, 55, 53, 50], melody: [70, null, 69, 67, null, 65, 62, null] },
          { bass: 38, chord: [50, 55, 57, 62], cello: [55, 54, 57, 54], melody: [67, null, 66, 69, null, 67, 66, null] },
          { bass: 38, chord: [48, 54, 57, 60], cello: [50, 54, 57, 50], melody: [69, null, 67, 66, null, null, null, null] },
        ]
      },
      {
        id: 'hymn-of-meaning',
        title: '生命之光',
        subtitle: '寧靜弦樂與豎琴 · D大調',
        tempo: 54,
        instrument: 'strings-harp',
        // Warm luminous Dmaj9 -> Bm9 -> Gmaj7 -> A6sus4 -> F#m7 -> Bm7 -> Em9 -> A13
        bars: [
          { bass: 38, chord: [50, 54, 57, 61, 64], pad: [50, 57, 61, 66], melody: [74, null, 73, 71, null, 69, 66, null] },
          { bass: 47, chord: [50, 54, 57, 61, 64], pad: [47, 54, 57, 62], melody: [71, null, 73, 74, null, 76, 74, null] },
          { bass: 43, chord: [50, 55, 59, 62, 66], pad: [43, 50, 59, 66], melody: [78, null, 76, 74, null, 71, 69, null] },
          { bass: 45, chord: [52, 57, 61, 62, 66], pad: [45, 52, 57, 64], melody: [73, null, null, 71, 69, null, 64, null] },
          { bass: 42, chord: [49, 54, 57, 61, 64], pad: [42, 49, 57, 61], melody: [73, null, 74, 76, null, 73, 71, null] },
          { bass: 47, chord: [50, 54, 57, 62, 66], pad: [47, 54, 59, 62], melody: [74, null, 71, 69, null, 66, 62, null] },
          { bass: 40, chord: [50, 55, 59, 62, 66], pad: [40, 47, 55, 62], melody: [67, null, 69, 71, null, 74, 73, null] },
          { bass: 45, chord: [52, 55, 61, 64, 66], pad: [45, 52, 57, 61], melody: [71, null, 69, 66, 64, null, null, null] },
        ]
      }
    ];
  }

  initContext() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    this.ctx = new AudioCtx();

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    // Subtle warm master tilt EQ (removes any digital harshness)
    this.warmFilter = this.ctx.createBiquadFilter();
    this.warmFilter.type = 'lowpass';
    this.warmFilter.frequency.setValueAtTime(4200, this.ctx.currentTime);
    this.warmFilter.Q.setValueAtTime(0.5, this.ctx.currentTime);
    this.warmFilter.connect(this.masterGain);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

    // Stereo warm hall convolution reverb
    this.reverbNode = this.ctx.createConvolver();
    this.reverbNode.buffer = this.createHallImpulse(3.2, 2.6);

    this.reverbGain = this.ctx.createGain();
    this.reverbGain.gain.setValueAtTime(0.58, this.ctx.currentTime);

    this.dryGain = this.ctx.createGain();
    this.dryGain.gain.setValueAtTime(0.68, this.ctx.currentTime);

    this.musicGain.connect(this.dryGain);
    this.musicGain.connect(this.reverbNode);
    this.reverbNode.connect(this.reverbGain);
    this.dryGain.connect(this.warmFilter);
    this.reverbGain.connect(this.warmFilter);
  }

  /**
   * Generates a rich, velvet wooden chamber hall impulse response.
   */
  createHallImpulse(duration, decay) {
    const rate = this.ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = this.ctx.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        // Low-pass smoothed noise for warm wooden absorption
        const white = Math.random() * 2 - 1;
        lp = lp * 0.72 + white * 0.28;
        // Soft pre-delay fade in
        const pre = i < rate * 0.025 ? i / (rate * 0.025) : 1;
        data[i] = lp * env * pre;
      }
    }
    return impulse;
  }

  /**
   * Warm Felt Piano note synthesizer with soft hammer transient and natural harmonic decay.
   */
  playFeltPiano(midi, time, duration = 2.8, velocity = 0.24, pan = 0) {
    if (!this.ctx || !midi) return;
    const freq = this.mtof(midi);
    const now = time;

    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    // Brighter on higher velocity, darker like felt piano on softer velocity
    const peakCutoff = Math.min(2800, freq * (2.6 + velocity * 3.5));
    filter.frequency.setValueAtTime(peakCutoff, now);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.15), now + duration * 0.85);
    filter.Q.setValueAtTime(0.7, now);

    // Stereo positioning (bass left, treble right)
    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    const stereoPos = pan !== 0 ? pan : Math.max(-0.45, Math.min(0.45, (midi - 60) / 36));
    if (panner) {
      panner.pan.setValueAtTime(stereoPos, now);
      filter.connect(noteGain);
      noteGain.connect(panner);
      panner.connect(this.musicGain);
    } else {
      filter.connect(noteGain);
      noteGain.connect(this.musicGain);
    }

    // Fundamental (warm triangle) + subtle detuned sine + soft 2nd harmonic
    const osc1 = this.ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 1.0009, now); // Gentle piano unison shimmer

    const osc3 = this.ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 2.0, now);

    const g1 = this.ctx.createGain();
    g1.gain.setValueAtTime(0.62, now);
    const g2 = this.ctx.createGain();
    g2.gain.setValueAtTime(0.48, now);
    const g3 = this.ctx.createGain();
    g3.gain.setValueAtTime(0.12, now);
    g3.gain.exponentialRampToValueAtTime(0.001, now + duration * 0.45);

    osc1.connect(g1);
    osc2.connect(g2);
    osc3.connect(g3);
    g1.connect(filter);
    g2.connect(filter);
    g3.connect(filter);

    // Piano amplitude envelope
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.45);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const stopAt = now + duration + 0.08;
    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);

    this.trackNode(osc1, stopAt);
  }

  /**
   * Expressive Bowed Cello synthesizer with wooden body resonance & gentle vibrato.
   */
  playCello(midi, time, duration = 2.4, velocity = 0.22) {
    if (!this.ctx || !midi) return;
    const freq = this.mtof(midi);
    const now = time;

    const osc1 = this.ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = this.ctx.createOscillator();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 0.9985, now);

    // Delayed expressive vibrato
    const vib = this.ctx.createOscillator();
    vib.type = 'sine';
    vib.frequency.setValueAtTime(4.8, now);
    const vibGain = this.ctx.createGain();
    vibGain.gain.setValueAtTime(0.0, now);
    vibGain.gain.linearRampToValueAtTime(freq * 0.0065, now + Math.min(0.9, duration * 0.45));
    vib.connect(vibGain);
    vibGain.connect(osc1.frequency);
    vibGain.connect(osc2.frequency);

    // Cello wooden body lowpass + warm resonant peak
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(650, now);
    lp.frequency.linearRampToValueAtTime(1180, now + duration * 0.45);
    lp.frequency.linearRampToValueAtTime(520, now + duration);
    lp.Q.setValueAtTime(1.1, now);

    const bodyPeak = this.ctx.createBiquadFilter();
    bodyPeak.type = 'peaking';
    bodyPeak.frequency.setValueAtTime(240, now);
    bodyPeak.gain.setValueAtTime(4.5, now);
    bodyPeak.Q.setValueAtTime(1.2, now);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + Math.min(0.55, duration * 0.3));
    env.gain.setValueAtTime(velocity * 0.88, now + duration * 0.72);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.15);

    const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    if (panner) {
      panner.pan.setValueAtTime(-0.18, now);
      osc1.connect(lp);
      osc2.connect(lp);
      lp.connect(bodyPeak);
      bodyPeak.connect(env);
      env.connect(panner);
      panner.connect(this.musicGain);
    } else {
      osc1.connect(lp);
      osc2.connect(lp);
      lp.connect(bodyPeak);
      bodyPeak.connect(env);
      env.connect(this.musicGain);
    }

    const stopAt = now + duration + 0.25;
    osc1.start(now);
    osc2.start(now);
    vib.start(now);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    vib.stop(stopAt);

    this.trackNode(osc1, stopAt);
  }

  /**
   * Lush Chamber String Pad swelling gently underneath.
   */
  playStringPad(midis, time, duration = 4.6, velocity = 0.085) {
    if (!this.ctx || !midis) return;
    const now = time;

    midis.forEach((midi, idx) => {
      const freq = this.mtof(midi);
      const oscA = this.ctx.createOscillator();
      const oscB = this.ctx.createOscillator();
      oscA.type = 'sawtooth';
      oscB.type = 'triangle';
      oscA.frequency.setValueAtTime(freq * 0.997, now);
      oscB.frequency.setValueAtTime(freq * 1.003, now);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, now);
      filter.frequency.linearRampToValueAtTime(1250, now + duration * 0.5);
      filter.frequency.linearRampToValueAtTime(680, now + duration);

      const env = this.ctx.createGain();
      const v = velocity / Math.sqrt(midis.length);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(v, now + duration * 0.35);
      env.gain.linearRampToValueAtTime(v * 0.85, now + duration * 0.72);
      env.gain.exponentialRampToValueAtTime(0.0001, now + duration + 0.3);

      const panner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
      const panVal = ((idx / Math.max(1, midis.length - 1)) - 0.5) * 0.7;
      if (panner) {
        panner.pan.setValueAtTime(panVal, now);
        oscA.connect(filter);
        oscB.connect(filter);
        filter.connect(env);
        env.connect(panner);
        panner.connect(this.musicGain);
      } else {
        oscA.connect(filter);
        oscB.connect(filter);
        filter.connect(env);
        env.connect(this.musicGain);
      }

      const stopAt = now + duration + 0.4;
      oscA.start(now);
      oscB.start(now);
      oscA.stop(stopAt);
      oscB.stop(stopAt);
      this.trackNode(oscA, stopAt);
    });
  }

  /**
   * Delicate Chamber Harp pluck for luminous overtones.
   */
  playHarp(midi, time, duration = 2.6, velocity = 0.14) {
    if (!this.ctx || !midi) return;
    const freq = this.mtof(midi);
    const now = time;

    const osc = this.ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, now);

    const harmonic = this.ctx.createOscillator();
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, now);
    filter.frequency.exponentialRampToValueAtTime(500, now + duration);

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(velocity, now + 0.009);
    env.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const hGain = this.ctx.createGain();
    hGain.gain.setValueAtTime(0.22, now);

    osc.connect(filter);
    harmonic.connect(hGain);
    hGain.connect(filter);
    filter.connect(env);
    env.connect(this.musicGain);

    const stopAt = now + duration + 0.1;
    osc.start(now);
    harmonic.start(now);
    osc.stop(stopAt);
    harmonic.stop(stopAt);
    this.trackNode(osc, stopAt);
  }

  /**
   * Subtle tactile parchment page-turn rustle sound effect.
   */
  playPageTurn() {
    if (!this.sfxEnabled) return;
    try {
      this.initContext();
      const now = this.ctx.currentTime;
      const dur = 0.32;
      const bufSize = Math.floor(this.ctx.sampleRate * dur);
      const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // Filtered soft pink-like paper noise
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        const t = i / bufSize;
        // Swell gently in middle like lifting and settling a thick rag-paper leaf
        const shape = Math.sin(t * Math.PI) * (0.65 + 0.35 * Math.sin(t * Math.PI * 2.5));
        data[i] = (b0 + b1 + b2) * shape * 0.9;
      }

      const src = this.ctx.createBufferSource();
      src.buffer = buffer;

      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(1100, now);
      bp.frequency.exponentialRampToValueAtTime(2200, now + dur * 0.55);
      bp.frequency.exponentialRampToValueAtTime(900, now + dur);
      bp.Q.setValueAtTime(0.85, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.18 * this.volume, now);

      src.connect(bp);
      bp.connect(gain);
      gain.connect(this.masterGain);
      src.start(now);
    } catch (e) {
      // Ignore if audio context not yet unlocked
    }
  }

  trackNode(node, stopAt) {
    this.activeNodes.add(node);
    node.onended = () => this.activeNodes.delete(node);
  }

  scheduleStep(step, time) {
    const track = this.tracks[this.currentTrackIndex];
    const barIdx = Math.floor(step / 8) % track.bars.length;
    const beatInBar = step % 8; // 8 eighth-notes per bar
    const bar = track.bars[barIdx];
    const eighthDur = (60 / track.tempo) / 2;

    // Subtle human rubato micro-timing (feels breathed & live, never robotic)
    const rubato = (Math.sin(step * 0.7) * 0.018);
    const t = time + rubato;

    if (track.instrument === 'piano-solo') {
      // Warm left-hand bass on beat 0
      if (beatInBar === 0) {
        this.playFeltPiano(bar.bass, t, eighthDur * 7.8, 0.24, -0.35);
      }
      // Flowing broken-chord arpeggio across the bar
      const arpOrder = [0, 1, 2, 3, 4, 3, 2, 1];
      const chordNote = bar.chord[arpOrder[beatInBar] % bar.chord.length];
      if (chordNote) {
        const vel = beatInBar === 0 ? 0.16 : (beatInBar === 4 ? 0.15 : 0.115);
        this.playFeltPiano(chordNote, t + 0.015, eighthDur * 3.8, vel);
      }
      // Singing lyrical upper melody
      const mel = bar.melody[beatInBar];
      if (mel) {
        this.playFeltPiano(mel, t, eighthDur * 4.5, 0.23, 0.24);
      }
    } else if (track.instrument === 'cello-piano') {
      // Sparse contemplative piano chords
      if (beatInBar === 0) {
        this.playFeltPiano(bar.bass, t, eighthDur * 8.2, 0.22, -0.32);
        bar.chord.forEach((n, i) => {
          this.playFeltPiano(n, t + 0.06 * (i + 1), eighthDur * 6.5, 0.13);
        });
      } else if (beatInBar === 4) {
        this.playFeltPiano(bar.chord[1], t, eighthDur * 4.2, 0.11);
        this.playFeltPiano(bar.chord[3], t + 0.05, eighthDur * 4.2, 0.11);
      }
      // Expressive bowed cello every 2 eighth-notes (quarter notes)
      if (beatInBar % 2 === 0 && bar.cello) {
        const cNote = bar.cello[beatInBar / 2];
        if (cNote) {
          this.playCello(cNote, t, eighthDur * 2.15, 0.24);
        }
      }
      // Delicate high piano reflections
      const mel = bar.melody[beatInBar];
      if (mel) {
        this.playFeltPiano(mel, t, eighthDur * 4.0, 0.17, 0.28);
      }
    } else if (track.instrument === 'strings-harp') {
      // Warm luminous string ensemble swell per bar
      if (beatInBar === 0 && bar.pad) {
        this.playStringPad(bar.pad, t, eighthDur * 8.5, 0.22);
        this.playFeltPiano(bar.bass, t, eighthDur * 8.2, 0.18, -0.25);
      }
      // Gentle harp arpeggio
      const harpNote = bar.chord[beatInBar % bar.chord.length];
      if (harpNote && beatInBar % 2 === 0) {
        this.playHarp(harpNote + 12, t + 0.02, eighthDur * 4.5, 0.11);
      }
      // Soft melody
      const mel = bar.melody[beatInBar];
      if (mel) {
        this.playFeltPiano(mel, t, eighthDur * 4.8, 0.19, 0.22);
      }
    }
  }

  scheduler() {
    if (!this.isPlaying || !this.ctx) return;
    const track = this.tracks[this.currentTrackIndex];
    const eighthDur = (60 / track.tempo) / 2;
    const stepsPerTrack = track.bars.length * 8 * this.cyclesPerTrack;

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      // Automatically advance to the next movement after completing this piece
      if (this.autoCycle && this.stepIndex >= stepsPerTrack) {
        this.currentTrackIndex = (this.currentTrackIndex + 1) % this.tracks.length;
        this.stepIndex = 0;
        // Brief poetic breath (1.1s reverberant decay) between movements
        this.nextNoteTime += 1.1;
        if (typeof this.onTrackChange === 'function') {
          this.onTrackChange(this.currentTrackIndex, this.tracks[this.currentTrackIndex], true);
        }
        return;
      }

      this.scheduleStep(this.stepIndex, this.nextNoteTime);
      this.nextNoteTime += eighthDur;
      this.stepIndex++;
    }
  }

  play() {
    this.initContext();
    if (this.isPlaying) return;
    this.isPlaying = true;

    const now = this.ctx.currentTime;
    this.musicGain.gain.cancelScheduledValues(now);
    this.musicGain.gain.setValueAtTime(Math.max(0.0001, this.musicGain.gain.value), now);
    this.musicGain.gain.linearRampToValueAtTime(0.95, now + 1.4);

    this.nextNoteTime = now + 0.08;
    this.scheduler();
    this.schedulerTimer = setInterval(() => this.scheduler(), 80);
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.musicGain) {
      const now = this.ctx.currentTime;
      this.musicGain.gain.cancelScheduledValues(now);
      this.musicGain.gain.setValueAtTime(this.musicGain.gain.value, now);
      this.musicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
    return this.isPlaying;
  }

  selectTrack(index) {
    if (index < 0 || index >= this.tracks.length) return;
    const wasPlaying = this.isPlaying;
    this.currentTrackIndex = index;
    this.stepIndex = 0;
    if (wasPlaying && this.ctx) {
      this.nextNoteTime = this.ctx.currentTime + 0.15;
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, parseFloat(val)));
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.06);
    }
  }
}

window.ChamberMusicEngine = ChamberMusicEngine;
