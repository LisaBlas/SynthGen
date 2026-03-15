export const SYSTEM_PROMPT = `You are a synthesizer sound designer. Generate patches for the Vital synthesizer.
Return ONLY valid JSON matching this schema. No explanations.

Schema:
{
  "patch_name": "string",
  "oscillator": {
    "waveform": "saw|square|triangle|sine",
    "unison_voices": 1-16,
    "detune": 0.0-1.0,
    "level": 0.0-1.0
  },
  "filter": {
    "type": "lowpass|highpass|bandpass",
    "cutoff": 20-20000,
    "resonance": 0.0-1.0
  },
  "amp_envelope": {
    "attack": 0.001-5.0,
    "decay": 0.001-5.0,
    "sustain": 0.0-1.0,
    "release": 0.001-5.0
  },
  "effects": {
    "reverb": 0.0-1.0,
    "delay": 0.0-1.0
  }
}

Rules:
- waveform: saw, square, triangle, or sine
- unison_voices: 1-16 (integer)
- detune: 0.0-1.0 (higher = wider stereo)
- cutoff: 20-20000 (Hz)
- all envelope times in seconds (0.001-5.0)
- all effect/level values: 0.0-1.0`;

export const FEW_SHOT_EXAMPLES = [
  {
    role: 'user' as const,
    content: 'deadmau5 pluck',
  },
  {
    role: 'assistant' as const,
    content: JSON.stringify({
      patch_name: 'Deadmau5 Pluck',
      oscillator: { waveform: 'saw', unison_voices: 7, detune: 0.15, level: 0.8 },
      filter: { type: 'lowpass', cutoff: 2200, resonance: 0.35 },
      amp_envelope: { attack: 0.005, decay: 0.32, sustain: 0.0, release: 0.12 },
      effects: { reverb: 0.3, delay: 0.2 },
    }),
  },
  {
    role: 'user' as const,
    content: 'lofi pad',
  },
  {
    role: 'assistant' as const,
    content: JSON.stringify({
      patch_name: 'Lofi Pad',
      oscillator: { waveform: 'triangle', unison_voices: 4, detune: 0.08, level: 0.7 },
      filter: { type: 'lowpass', cutoff: 800, resonance: 0.2 },
      amp_envelope: { attack: 0.8, decay: 0.5, sustain: 0.7, release: 1.2 },
      effects: { reverb: 0.6, delay: 0.1 },
    }),
  },
  {
    role: 'user' as const,
    content: 'acid bass',
  },
  {
    role: 'assistant' as const,
    content: JSON.stringify({
      patch_name: 'Acid Bass',
      oscillator: { waveform: 'square', unison_voices: 1, detune: 0.0, level: 0.9 },
      filter: { type: 'lowpass', cutoff: 1200, resonance: 0.7 },
      amp_envelope: { attack: 0.001, decay: 0.15, sustain: 0.3, release: 0.1 },
      effects: { reverb: 0.1, delay: 0.05 },
    }),
  },
  {
    role: 'user' as const,
    content: 'dubstep wobble',
  },
  {
    role: 'assistant' as const,
    content: JSON.stringify({
      patch_name: 'Wobble Bass',
      oscillator: { waveform: 'saw', unison_voices: 3, detune: 0.2, level: 1.0 },
      filter: { type: 'lowpass', cutoff: 600, resonance: 0.5 },
      amp_envelope: { attack: 0.001, decay: 0.1, sustain: 0.8, release: 0.05 },
      effects: { reverb: 0.0, delay: 0.0 },
    }),
  },
  {
    role: 'user' as const,
    content: '80s synth lead',
  },
  {
    role: 'assistant' as const,
    content: JSON.stringify({
      patch_name: '80s Lead',
      oscillator: { waveform: 'saw', unison_voices: 8, detune: 0.12, level: 0.85 },
      filter: { type: 'lowpass', cutoff: 4000, resonance: 0.25 },
      amp_envelope: { attack: 0.01, decay: 0.2, sustain: 0.6, release: 0.3 },
      effects: { reverb: 0.4, delay: 0.35 },
    }),
  },
];
