import type { SynthPatch } from './types';

export interface ModuleInfo {
  id: string;
  name: string;
  category: 'core' | 'modulation' | 'effects' | 'advanced';
  implemented: boolean;
  comingSoon?: boolean;
}

export const ALL_MODULES: ModuleInfo[] = [
  // Core
  { id: 'oscillator', name: 'Oscillator', category: 'core', implemented: true },
  { id: 'filter', name: 'Filter', category: 'core', implemented: true },
  { id: 'amp_envelope', name: 'Amp Envelope', category: 'core', implemented: true },

  // Modulation
  { id: 'lfo', name: 'LFO', category: 'modulation', implemented: false, comingSoon: true },
  { id: 'filter_envelope', name: 'Filter Envelope', category: 'modulation', implemented: false, comingSoon: true },

  // Additional Oscillators
  { id: 'oscillator_2', name: 'Oscillator 2', category: 'core', implemented: false, comingSoon: true },
  { id: 'noise', name: 'Noise Generator', category: 'core', implemented: false, comingSoon: true },
  { id: 'sub_osc', name: 'Sub Oscillator', category: 'core', implemented: false, comingSoon: true },

  // Effects
  { id: 'effects', name: 'Effects (Reverb/Delay)', category: 'effects', implemented: true },
  { id: 'chorus', name: 'Chorus', category: 'effects', implemented: false, comingSoon: true },
  { id: 'distortion', name: 'Distortion', category: 'effects', implemented: false, comingSoon: true },

  // Advanced
  { id: 'portamento', name: 'Portamento', category: 'advanced', implemented: false, comingSoon: true },
  { id: 'ring_mod', name: 'Ring Modulator', category: 'advanced', implemented: false, comingSoon: true },
];

export function getActiveModules(patch: SynthPatch): Set<string> {
  const active = new Set<string>();

  // Oscillator - always active
  active.add('oscillator');

  // Filter - active if resonance > 0 or cutoff is significantly modified
  if (patch.filter.resonance > 0.1 || patch.filter.cutoff < 15000) {
    active.add('filter');
  }

  // Amp Envelope - always active
  active.add('amp_envelope');

  // Effects - active if any effect has value > 0
  if (patch.effects.reverb > 0.05 || patch.effects.delay > 0.05) {
    active.add('effects');
  }

  return active;
}

export function getModulesByCategory() {
  const categories = {
    core: ALL_MODULES.filter(m => m.category === 'core'),
    modulation: ALL_MODULES.filter(m => m.category === 'modulation'),
    effects: ALL_MODULES.filter(m => m.category === 'effects'),
    advanced: ALL_MODULES.filter(m => m.category === 'advanced'),
  };
  return categories;
}
