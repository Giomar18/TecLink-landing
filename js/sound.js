/**
 * ============================================================
 * TECLINK — Optional Ambient Sound System
 * Creates elegant procedural audio using Web Audio API.
 * No external audio files required — pure synthesis.
 *
 * Sound design: subtle ambient hum + occasional chime tones
 * User must explicitly enable it (accessibility / autoplay policy)
 * ============================================================
 */

(function SoundSystem() {
  'use strict';

  let audioCtx   = null;
  let masterGain = null;
  let isPlaying  = false;
  let ambientNodes = [];
  let chimeInterval = null;

  /* ── AUDIO CONTEXT ────────────────────────────────────── */
  function createContext() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    audioCtx   = new AudioCtx();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioCtx.destination);
    return true;
  }

  /* ── AMBIENT DRONE ────────────────────────────────────── */
  function createDrone(freq, gainVal) {
    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filt = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.value = freq;

    filt.type = 'lowpass';
    filt.frequency.value = 300;
    filt.Q.value = 0.5;

    gain.gain.value = gainVal;

    osc.connect(filt);
    filt.connect(gain);
    gain.connect(masterGain);
    osc.start();

    // Slow frequency modulation for "alive" feel
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.frequency.value = 0.05 + Math.random() * 0.05;
    lfoGain.gain.value = freq * 0.02;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    lfo.start();

    return { osc, gain, lfo };
  }

  /* ── CHIME TONE ───────────────────────────────────────── */
  function playChime() {
    if (!isPlaying || !audioCtx) return;

    // Pentatonic scale frequencies (ethereal feel)
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33];
    const freq  = notes[Math.floor(Math.random() * notes.length)];

    const osc  = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const reverb = audioCtx.createConvolver();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.5, audioCtx.currentTime + 2);

    gain.gain.setValueAtTime(0, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 3);

    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(audioCtx.currentTime);
    osc.stop(audioCtx.currentTime + 3);
  }

  /* ── START ────────────────────────────────────────────── */
  function start() {
    if (isPlaying) return;
    if (!audioCtx && !createContext()) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    isPlaying = true;

    // Create ambient drone layer (3 oscillators at different freqs)
    ambientNodes.push(createDrone(40,  0.15));   // Sub bass
    ambientNodes.push(createDrone(80,  0.08));   // Bass
    ambientNodes.push(createDrone(160, 0.04));   // Low mid

    // Fade in master gain
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 2);

    // Schedule chimes every 4-8 seconds
    scheduleNextChime();
  }

  function scheduleNextChime() {
    if (!isPlaying) return;
    const delay = 4000 + Math.random() * 4000;
    chimeInterval = setTimeout(() => {
      playChime();
      scheduleNextChime();
    }, delay);
  }

  /* ── STOP ─────────────────────────────────────────────── */
  function stop() {
    if (!isPlaying || !audioCtx) return;
    isPlaying = false;

    clearTimeout(chimeInterval);

    // Fade out master
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.5);

    // Stop all oscillators after fade
    setTimeout(() => {
      ambientNodes.forEach(n => {
        try { n.osc.stop(); n.lfo.stop(); } catch(e) {}
      });
      ambientNodes = [];
    }, 1600);
  }

  /* ── TOGGLE BUTTON ────────────────────────────────────── */
  function init() {
    const btn   = document.getElementById('sound-toggle');
    const iconOn  = btn?.querySelector('.sound-toggle__icon--on');
    const iconOff = btn?.querySelector('.sound-toggle__icon--off');
    if (!btn) return;

    btn.addEventListener('click', () => {
      if (isPlaying) {
        stop();
        if (iconOn)  iconOn.style.display  = 'none';
        if (iconOff) iconOff.style.display = '';
        btn.title = 'Activar sonido ambiente';
      } else {
        start();
        if (iconOn)  iconOn.style.display  = '';
        if (iconOff) iconOff.style.display = 'none';
        btn.title = 'Desactivar sonido ambiente';
      }
    });

    // Click event also triggers chime
    document.addEventListener('click', (e) => {
      if (isPlaying && !e.target.closest('#sound-toggle')) {
        playChime();
      }
    });
  }

  window.SoundSystem = { init, start, stop };

})();
