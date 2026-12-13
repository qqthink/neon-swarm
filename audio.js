/**
 * NEON SWARM: CORE SURVIVOR — Procedural Web Audio API Engine
 * Zero external audio files. Crisp combat SFX (pew, zap, blade whoosh, EMP nova,
 * homing missile, prism laser), rising XP pickup chime, level-up synth fanfare,
 * boss warning alarm, jackpot flourish, and toggleable 128 BPM synthwave bassline.
 */
(function (global) {
  'use strict';

  const STORAGE_MUTE = 'neonswarm_muted_v1';
  const STORAGE_MUSIC = 'neonswarm_music_v1';

  // Pentatonic XP chime frequencies (Hz)
  const XP_NOTES = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];

  // 128 BPM 16th-note driving synthwave bassline pattern (A minor -> F -> G -> E)
  const BASS_STEPS = [
    110.0, 110.0, 220.0, 110.0, 110.0, 110.0, 220.0, 130.81,
    87.31, 87.31, 174.61, 87.31, 87.31, 87.31, 174.61, 110.0,
    98.0, 98.0, 196.0, 98.0, 98.0, 98.0, 196.0, 110.0,
    82.41, 82.41, 164.81, 82.41, 98.0, 98.0, 123.47, 110.0,
  ];

  // Subtle upper synth arpeggio accents on select steps
  const ARP_STEPS = [
    440.0, 0, 523.25, 0, 659.25, 0, 523.25, 0,
    349.23, 0, 440.0, 0, 523.25, 0, 440.0, 0,
    392.0, 0, 493.88, 0, 587.33, 0, 493.88, 0,
    329.63, 0, 415.3, 0, 493.88, 0, 659.25, 0,
  ];

  class NeonSwarmAudio {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.sfxGain = null;
      this.musicGain = null;
      this.noiseBuffer = null;

      this.userMuted = this._loadBool(STORAGE_MUTE, false);
      this.sdkMuted = false;
      this.adMuted = false;
      this.musicEnabled = this._loadBool(STORAGE_MUSIC, true);

      this._musicRunning = false;
      this._musicTimer = null;
      this._musicStep = 0;
      this._nextNoteTime = 0;
      this._xpCombo = 0;
      this._lastXpTime = 0;
      this._lastSoundAt = Object.create(null);
    }

    _loadBool(key, fallback) {
      try {
        const val = global.localStorage.getItem(key);
        if (val === '1') return true;
        if (val === '0') return false;
      } catch (_e) {}
      return fallback;
    }

    _saveBool(key, value) {
      try {
        global.localStorage.setItem(key, value ? '1' : '0');
      } catch (_e) {}
    }

    isEffectivelyMuted() {
      return this.userMuted || this.sdkMuted || this.adMuted;
    }

    unlock() {
      if (!this.ctx) {
        const AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return false;
        try {
          this.ctx = new AudioCtx();
          this.masterGain = this.ctx.createGain();
          this.sfxGain = this.ctx.createGain();
          this.musicGain = this.ctx.createGain();

          this.sfxGain.gain.value = 0.72;
          this.musicGain.gain.value = this.musicEnabled ? 0.32 : 0.0;
          this.masterGain.gain.value = this.isEffectivelyMuted() ? 0 : 0.85;

          this.sfxGain.connect(this.masterGain);
          this.musicGain.connect(this.masterGain);
          this.masterGain.connect(this.ctx.destination);

          this._buildNoiseBuffer();
        } catch (_e) {
          this.ctx = null;
          return false;
        }
      }

      if (this.ctx && this.ctx.state === 'suspended') {
        try {
          this.ctx.resume();
        } catch (_e) {}
      }
      this._syncGains();
      return !!this.ctx;
    }

    _buildNoiseBuffer() {
      if (!this.ctx) return;
      const sampleRate = this.ctx.sampleRate;
      const length = Math.floor(sampleRate * 0.45);
      const buffer = this.ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      this.noiseBuffer = buffer;
    }

    _syncGains() {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const targetMaster = this.isEffectivelyMuted() ? 0.0 : 0.85;
      const targetMusic = this.musicEnabled && !this.isEffectivelyMuted() ? 0.30 : 0.0;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(targetMaster, now, 0.025);
        this.musicGain.gain.cancelScheduledValues(now);
        this.musicGain.gain.setTargetAtTime(targetMusic, now, 0.03);
      } catch (_e) {}
    }

    setUserMuted(muted) {
      this.userMuted = !!muted;
      this._saveBool(STORAGE_MUTE, this.userMuted);
      this._syncGains();
    }

    toggleMute() {
      this.setUserMuted(!this.userMuted);
      return this.userMuted;
    }

    setMusicEnabled(enabled) {
      this.musicEnabled = !!enabled;
      this._saveBool(STORAGE_MUSIC, this.musicEnabled);
      this._syncGains();
      return this.musicEnabled;
    }

    toggleMusic() {
      return this.setMusicEnabled(!this.musicEnabled);
    }

    setSdkMuted(muted) {
      this.sdkMuted = !!muted;
      this._syncGains();
    }

    setAdMuted(muted) {
      this.adMuted = !!muted;
      this._syncGains();
    }

    _canPlay(key, minIntervalMs) {
      if (!this.ctx || this.isEffectivelyMuted()) return false;
      if (this.ctx.state !== 'running') return false;
      const nowMs = performance.now();
      const prev = this._lastSoundAt[key] || 0;
      if (nowMs - prev < minIntervalMs) return false;
      this._lastSoundAt[key] = nowMs;
      return true;
    }

    // ---- 128 BPM Synthwave Bassline Engine ----
    startMusic() {
      if (this._musicRunning) return;
      this._musicRunning = true;
      if (this.ctx) {
        this._nextNoteTime = this.ctx.currentTime + 0.06;
      }
      if (!this._musicTimer) {
        this._musicTimer = global.setInterval(() => this._scheduleMusic(), 45);
      }
    }

    stopMusic() {
      this._musicRunning = false;
      if (this._musicTimer) {
        global.clearInterval(this._musicTimer);
        this._musicTimer = null;
      }
    }

    _scheduleMusic() {
      if (!this._musicRunning || !this.ctx || this.ctx.state !== 'running') return;
      if (!this.musicEnabled || this.isEffectivelyMuted()) {
        this._nextNoteTime = this.ctx.currentTime + 0.08;
        return;
      }

      const stepDur = 60 / 128 / 4; // 16th note at 128 BPM (~0.1171875s)
      const lookahead = 0.14;
      if (this._nextNoteTime < this.ctx.currentTime) {
        this._nextNoteTime = this.ctx.currentTime + 0.03;
      }

      while (this._nextNoteTime < this.ctx.currentTime + lookahead) {
        const stepIdx = this._musicStep % BASS_STEPS.length;
        this._playBassStep(BASS_STEPS[stepIdx], this._nextNoteTime, stepDur, stepIdx % 4 === 0);
        const arpFreq = ARP_STEPS[stepIdx];
        if (arpFreq > 0) {
          this._playArpStep(arpFreq, this._nextNoteTime, stepDur * 1.4);
        }
        if (stepIdx % 4 === 0) {
          this._playSoftKick(this._nextNoteTime);
        }
        this._nextNoteTime += stepDur;
        this._musicStep = (this._musicStep + 1) % BASS_STEPS.length;
      }
    }

    _playBassStep(freq, time, dur, accent) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(accent ? 540 : 380, time);
      filter.frequency.exponentialRampToValueAtTime(140, time + dur * 0.92);
      filter.Q.value = 3.2;

      const peak = accent ? 0.28 : 0.21;
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(peak, time + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur * 0.94);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      osc.start(time);
      osc.stop(time + dur + 0.01);
    }

    _playArpStep(freq, time, dur) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.0001, time);
      gain.gain.linearRampToValueAtTime(0.065, time + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + dur);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + dur + 0.01);
    }

    _playSoftKick(time) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(115, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);
      gain.gain.setValueAtTime(0.24, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(time);
      osc.stop(time + 0.12);
    }

    // ---- Combat & UI SFX ----
    playPew(evolved) {
      if (!this._canPlay('pew', 42)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = evolved ? 'sawtooth' : 'triangle';
      const base = evolved ? 980 : 760;
      osc.frequency.setValueAtTime(base + (Math.random() - 0.5) * 90, t);
      osc.frequency.exponentialRampToValueAtTime(210, t + 0.065);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.075);
    }

    playZap() {
      if (!this._canPlay('zap', 70)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1420, t);
      osc.frequency.linearRampToValueAtTime(620, t + 0.03);
      osc.frequency.linearRampToValueAtTime(1680, t + 0.055);
      osc.frequency.exponentialRampToValueAtTime(280, t + 0.11);
      gain.gain.setValueAtTime(0.13, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.115);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.12);
    }

    playBladeSlice() {
      if (!this._canPlay('blade', 65)) return;
      if (!this.noiseBuffer) return;
      const t = this.ctx.currentTime;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2200, t);
      filter.frequency.exponentialRampToValueAtTime(750, t + 0.07);
      filter.Q.value = 3.5;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.14, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      src.start(t);
      src.stop(t + 0.08);
    }

    playNova() {
      if (!this._canPlay('nova', 140)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(260, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.34);
      gain.gain.setValueAtTime(0.28, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.37);
    }

    playMissileLaunch() {
      if (!this._canPlay('missile', 90)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, t);
      osc.frequency.exponentialRampToValueAtTime(880, t + 0.11);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.125);
    }

    playExplosion(big) {
      if (!this._canPlay(big ? 'bigBoom' : 'boom', big ? 120 : 55)) return;
      const t = this.ctx.currentTime;
      if (this.noiseBuffer) {
        const src = this.ctx.createBufferSource();
        src.buffer = this.noiseBuffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(big ? 920 : 680, t);
        filter.frequency.exponentialRampToValueAtTime(110, t + (big ? 0.34 : 0.14));
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(big ? 0.32 : 0.15, t);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + (big ? 0.35 : 0.15));
        src.connect(filter);
        filter.connect(gain);
        gain.connect(this.sfxGain);
        src.start(t);
        src.stop(t + (big ? 0.36 : 0.16));
      }
    }

    playLaserBeam() {
      if (!this._canPlay('laser', 180)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, t);
      osc.frequency.linearRampToValueAtTime(640, t + 0.16);
      gain.gain.setValueAtTime(0.09, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.21);
    }

    playXpPickup(isGold) {
      if (!this._canPlay('xp', 32)) return;
      const nowMs = performance.now();
      if (nowMs - this._lastXpTime > 650) {
        this._xpCombo = 0;
      } else {
        this._xpCombo = Math.min(XP_NOTES.length - 1, this._xpCombo + 1);
      }
      this._lastXpTime = nowMs;

      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const freq = XP_NOTES[this._xpCombo] * (isGold ? 1.25 : 1.0);
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.12, t + 0.065);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.09);
    }

    playPlayerHit(shielded) {
      if (!this._canPlay('hit', 140)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = shielded ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(shielded ? 560 : 185, t);
      osc.frequency.exponentialRampToValueAtTime(shielded ? 220 : 62, t + 0.18);
      gain.gain.setValueAtTime(0.24, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.19);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.2);
    }

    playLevelUp() {
      if (!this.ctx || this.isEffectivelyMuted() || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const start = t + idx * 0.065;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.19, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.26);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(start);
        osc.stop(start + 0.28);
      });
    }

    playBossAlarm() {
      if (!this.ctx || this.isEffectivelyMuted() || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      for (let i = 0; i < 3; i++) {
        const start = t + i * 0.22;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, start);
        osc.frequency.linearRampToValueAtTime(340, start + 0.14);
        gain.gain.setValueAtTime(0.18, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.18);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(start);
        osc.stop(start + 0.19);
      }
    }

    playJackpot() {
      if (!this.ctx || this.isEffectivelyMuted() || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const notes = [587.33, 739.99, 880.0, 1174.66, 1479.98];
      notes.forEach((freq, idx) => {
        const start = t + idx * 0.06;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.18, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.34);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(start);
        osc.stop(start + 0.35);
      });
    }

    playUiClick() {
      if (!this._canPlay('ui', 40)) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(720, t);
      osc.frequency.exponentialRampToValueAtTime(980, t + 0.045);
      gain.gain.setValueAtTime(0.11, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(t);
      osc.stop(t + 0.06);
    }

    playGameOver() {
      if (!this.ctx || this.isEffectivelyMuted() || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const notes = [392.0, 349.23, 311.13, 220.0];
      notes.forEach((freq, idx) => {
        const start = t + idx * 0.12;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.16, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.32);
        osc.connect(gain);
        gain.connect(this.sfxGain);
        osc.start(start);
        osc.stop(start + 0.34);
      });
    }
  }

  global.NeonSwarmAudio = new NeonSwarmAudio();
})(window);
