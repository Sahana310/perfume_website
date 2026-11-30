// High-End Luxury Procedural Sound Designer
// Strictly natural environmental acoustic soundscapes:
// - Desert: Gentle natural desert wind & sand whisper (zero engine rumbling)
// - Forest: Soft rustling leaves & distant crystalline bird calls
// - Floral: Delicate airy breeze & ethereal crystal chimes
// - Ocean: Rolling surf wave swells & spray mist
// - Volcanic: Gentle wind & delicate ember crackles (zero mechanical rumble)
// - Collection: Refined luxury gallery tonal resonance
// - Christmas: Sophisticated festive celesta chimes & soft acoustic piano chords

class LuxuryAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = true;
  private currentSceneIndex: number = 0;

  // Master nodes
  private masterGain: GainNode | null = null;
  private sceneGains: GainNode[] = [];

  // Wind / Air Noise generators
  private airSource: AudioBufferSourceNode | null = null;
  private airFilter: BiquadFilterNode | null = null;
  private airGain: GainNode | null = null;

  // Ocean swell LFO
  private oceanGain: GainNode | null = null;
  private oceanFilter: BiquadFilterNode | null = null;
  private oceanLfo: OscillatorNode | null = null;
  private oceanLfoGain: GainNode | null = null;

  // Ambient event interval
  private eventInterval: any = null;

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master output
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Setup clean procedural atmospheric air noise (pink noise, zero harshness, zero motor rumble)
      this.setupAirEngine();

      // Setup dynamic procedural ocean wave swell
      this.setupOceanWaveEngine();

      // Setup periodic natural sound generator (bird calls, delicate chimes, ember crackles, festive bells)
      this.startNaturalEventLoop();
    } catch (e) {
      console.warn('AudioContext deferred initialization:', e);
    }
  }

  // Pure natural airy breeze via filtered soft pink noise
  private setupAirEngine() {
    if (!this.ctx || !this.masterGain) return;
    const sampleRate = this.ctx.sampleRate;
    const bufferSize = sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    // Pink noise generation algorithm (Paul Kellet's filter method)
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.05;
      b6 = white * 0.115926;
    }

    this.airSource = this.ctx.createBufferSource();
    this.airSource.buffer = buffer;
    this.airSource.loop = true;

    // Bandpass filter for soft natural wind (600Hz - 1200Hz, avoids low bass rumble!)
    this.airFilter = this.ctx.createBiquadFilter();
    this.airFilter.type = 'bandpass';
    this.airFilter.frequency.setValueAtTime(750, this.ctx.currentTime);
    this.airFilter.Q.setValueAtTime(1.0, this.ctx.currentTime);

    this.airGain = this.ctx.createGain();
    this.airGain.gain.setValueAtTime(0.22, this.ctx.currentTime);

    this.airSource.connect(this.airFilter);
    this.airFilter.connect(this.airGain);
    this.airGain.connect(this.masterGain);
    this.airSource.start();
  }

  // Ocean wave rolling swell: LFO modulates filter frequency and volume in 5-6 second periods
  private setupOceanWaveEngine() {
    if (!this.ctx || !this.masterGain) return;
    const sampleRate = this.ctx.sampleRate;
    const bufferSize = sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, bufferSize, sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.1;
    }

    const oceanNoise = this.ctx.createBufferSource();
    oceanNoise.buffer = buffer;
    oceanNoise.loop = true;

    this.oceanFilter = this.ctx.createBiquadFilter();
    this.oceanFilter.type = 'lowpass';
    this.oceanFilter.frequency.setValueAtTime(450, this.ctx.currentTime);
    this.oceanFilter.Q.setValueAtTime(2.2, this.ctx.currentTime);

    this.oceanGain = this.ctx.createGain();
    this.oceanGain.gain.setValueAtTime(0.0001, this.ctx.currentTime); // Silent until Ocean world

    // 0.18 Hz LFO for natural wave breathing period (approx 5.5 seconds per wave)
    this.oceanLfo = this.ctx.createOscillator();
    this.oceanLfo.frequency.setValueAtTime(0.18, this.ctx.currentTime);

    this.oceanLfoGain = this.ctx.createGain();
    this.oceanLfoGain.gain.setValueAtTime(280, this.ctx.currentTime);

    this.oceanLfo.connect(this.oceanLfoGain);
    this.oceanLfoGain.connect(this.oceanFilter.frequency);
    this.oceanLfo.start();

    oceanNoise.connect(this.oceanFilter);
    this.oceanFilter.connect(this.oceanGain);
    this.oceanGain.connect(this.masterGain);
    oceanNoise.start();
  }

  // Natural environment event generator
  private startNaturalEventLoop() {
    if (this.eventInterval) clearInterval(this.eventInterval);

    this.eventInterval = setInterval(() => {
      if (this.isMuted || !this.ctx || this.ctx.state !== 'running') return;

      switch (this.currentSceneIndex) {
        case 0:
          // Desert: delicate high-register sand drift whisper
          this.playSandWhisper();
          break;
        case 1:
          // Forest: distant natural bird call or leaf rustle
          if (Math.random() > 0.4) {
            this.playForestBirdCall();
          } else {
            this.playFoliageRustle();
          }
          break;
        case 2:
          // Crimson Floral: delicate crystalline wind chime ping
          if (Math.random() > 0.35) {
            this.playEtherealChime();
          }
          break;
        case 3:
          // Ocean: soft sea spray wave crash crest
          this.playWaveSpray();
          break;
        case 4:
          // Volcanic: very subtle, delicate ember crackles
          if (Math.random() > 0.4) {
            this.playEmberPop();
          }
          break;
        case 5:
          // Collection: elegant luxury gallery acoustic tone
          if (Math.random() > 0.5) {
            this.playGalleryTone();
          }
          break;
        case 6:
          // Christmas Offer: sophisticated festive celesta bell chime
          this.playFestiveBell();
          break;
      }
    }, 2800);
  }

  // Desert: delicate airy sand sweep
  private playSandWhisper() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.setValueAtTime(1400, t);
    osc.frequency.linearRampToValueAtTime(1800, t + 0.8);
    gain.gain.setValueAtTime(0.015, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.85);
  }

  // Forest: distant crystalline bird chirp (FM bell tone)
  private playForestBirdCall() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    const startFreq = 2600 + Math.random() * 800;
    osc.frequency.setValueAtTime(startFreq, t);
    osc.frequency.linearRampToValueAtTime(startFreq * 1.35, t + 0.06);
    osc.frequency.linearRampToValueAtTime(startFreq * 0.95, t + 0.14);

    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.18);
  }

  // Forest: gentle foliage rustle
  private playFoliageRustle() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(850, t);
    osc.frequency.exponentialRampToValueAtTime(1200, t + 0.25);
    gain.gain.setValueAtTime(0.018, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.3);
  }

  // Floral: ethereal crystal chime
  private playEtherealChime() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const notes = [659.25, 880.0, 987.77, 1318.51]; // E5, A5, B5, E6
    const freq = notes[Math.floor(Math.random() * notes.length)];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 1.65);
  }

  // Ocean: wave spray splash
  private playWaveSpray() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.setValueAtTime(520, t);
    osc.frequency.linearRampToValueAtTime(320, t + 1.2);

    gain.gain.setValueAtTime(0.03, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.2);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 1.25);
  }

  // Volcanic: high-register micro ember snap (sparse and delicate)
  private playEmberPop() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.frequency.setValueAtTime(2200 + Math.random() * 1200, t);

    gain.gain.setValueAtTime(0.02, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  // Collection: minimal luxury gallery tone
  private playGalleryTone() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(554.37, t); // C#5 luxury harmonic

    gain.gain.setValueAtTime(0.025, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.0);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 2.05);
  }

  // Christmas Offer: sophisticated festive celesta chime
  private playFestiveBell() {
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const bellNotes = [1046.5, 1318.51, 1567.98, 2093.0]; // C6, E6, G6, C7
    const freq = bellNotes[Math.floor(Math.random() * bellNotes.length)];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);

    gain.gain.setValueAtTime(0.045, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 1.45);
  }

  // Synchronise soundscape seamlessly with the visible environment (0 to 6)
  public setScene(index: number) {
    this.currentSceneIndex = Math.max(0, Math.min(6, index));
    if (!this.ctx || !this.masterGain) return;

    const t = this.ctx.currentTime;

    // Filter frequency and air gain response according to scene
    if (this.airFilter && this.airGain) {
      switch (this.currentSceneIndex) {
        case 0: // Desert: warm airy wind
          this.airFilter.frequency.setTargetAtTime(800, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.24, t, 0.6);
          break;
        case 1: // Forest: canopy whisper
          this.airFilter.frequency.setTargetAtTime(1100, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.18, t, 0.6);
          break;
        case 2: // Floral: gentle breeze
          this.airFilter.frequency.setTargetAtTime(700, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.15, t, 0.6);
          break;
        case 3: // Ocean: strong sea air
          this.airFilter.frequency.setTargetAtTime(950, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.22, t, 0.6);
          break;
        case 4: // Volcanic: subtle high air
          this.airFilter.frequency.setTargetAtTime(650, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.16, t, 0.6);
          break;
        case 5: // Collection: quiet pristine space
          this.airFilter.frequency.setTargetAtTime(500, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.08, t, 0.6);
          break;
        case 6: // Christmas: soft warm festive room
          this.airFilter.frequency.setTargetAtTime(600, t, 0.8);
          this.airGain.gain.setTargetAtTime(0.1, t, 0.6);
          break;
      }
    }

    // Ocean swell is active ONLY in Ocean world (index 3)
    if (this.oceanGain) {
      const targetOceanGain = this.currentSceneIndex === 3 ? 0.28 : 0.0001;
      this.oceanGain.gain.setTargetAtTime(targetOceanGain, t, 1.2);
    }
  }

  public setWorld(index: number) {
    this.setScene(index);
  }

  // Sound toggle button (Sound On / Sound Off)
  public toggleMute(): boolean {
    if (!this.ctx) {
      this.init();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.isMuted = !this.isMuted;
    if (this.ctx && this.masterGain) {
      // Sound Off fades to 0 immediately
      const targetGain = this.isMuted ? 0.0001 : 0.28;
      this.masterGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.2);
    }
    return !this.isMuted;
  }

  public getIsPlaying(): boolean {
    return !this.isMuted;
  }
}

export const audioEngine = new LuxuryAudioEngine();
