import { z } from 'zod';

export const patchSchema = z.object({
  patch_name: z.string(),
  oscillator: z.object({
    waveform: z.enum(['saw', 'square', 'triangle', 'sine']),
    unison_voices: z.number().int().min(1).max(16),
    detune: z.number().min(0).max(1),
    level: z.number().min(0).max(1),
  }),
  filter: z.object({
    type: z.enum(['lowpass', 'highpass', 'bandpass']),
    cutoff: z.number().min(20).max(20000),
    resonance: z.number().min(0).max(1),
  }),
  amp_envelope: z.object({
    attack: z.number().min(0.001).max(5),
    decay: z.number().min(0.001).max(5),
    sustain: z.number().min(0).max(1),
    release: z.number().min(0.001).max(5),
  }),
  effects: z.object({
    reverb: z.number().min(0).max(1),
    delay: z.number().min(0).max(1),
  }),
});

export type SynthPatch = z.infer<typeof patchSchema>;
