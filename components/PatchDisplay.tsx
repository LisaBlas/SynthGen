import { VisualModule } from './visuals/VisualModule';
import { WaveformVisualizer } from './visuals/WaveformVisualizer';
import { FilterCurve } from './visuals/FilterCurve';
import { EnvelopeGraph } from './visuals/EnvelopeGraph';
import { EffectsVisual } from './visuals/EffectsVisual';
import type { SynthPatch } from '@/lib/types';

interface PatchDisplayProps {
  patch: SynthPatch;
}

export function PatchDisplay({ patch }: PatchDisplayProps) {
  // Format values for display
  const formatCutoff = (hz: number) => {
    if (hz >= 1000) {
      return `${(hz / 1000).toFixed(1)}kHz`;
    }
    return `${Math.round(hz)}Hz`;
  };

  const formatTime = (seconds: number) => {
    if (seconds >= 1) {
      return `${seconds.toFixed(2)}s`;
    }
    return `${Math.round(seconds * 1000)}ms`;
  };

  const formatPercent = (value: number) => {
    return `${Math.round(value * 100)}%`;
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 text-center">
        {patch.patch_name}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <VisualModule
          title="OSCILLATOR"
          params={{
            waveform: patch.oscillator.waveform,
            unison: patch.oscillator.unison_voices,
            detune: patch.oscillator.detune.toFixed(2),
            level: formatPercent(patch.oscillator.level),
          }}
        >
          <WaveformVisualizer
            waveform={patch.oscillator.waveform}
            unisonVoices={patch.oscillator.unison_voices}
            detune={patch.oscillator.detune}
            level={patch.oscillator.level}
          />
        </VisualModule>

        <VisualModule
          title="FILTER"
          params={{
            type: patch.filter.type,
            cutoff: formatCutoff(patch.filter.cutoff),
            resonance: formatPercent(patch.filter.resonance),
          }}
        >
          <FilterCurve
            type={patch.filter.type}
            cutoff={patch.filter.cutoff}
            resonance={patch.filter.resonance}
          />
        </VisualModule>

        <VisualModule
          title="AMP ENVELOPE"
          params={{
            attack: formatTime(patch.amp_envelope.attack),
            decay: formatTime(patch.amp_envelope.decay),
            sustain: formatPercent(patch.amp_envelope.sustain),
            release: formatTime(patch.amp_envelope.release),
          }}
        >
          <EnvelopeGraph
            attack={patch.amp_envelope.attack}
            decay={patch.amp_envelope.decay}
            sustain={patch.amp_envelope.sustain}
            release={patch.amp_envelope.release}
          />
        </VisualModule>

        <VisualModule
          title="EFFECTS"
          params={{
            reverb: formatPercent(patch.effects.reverb),
            delay: formatPercent(patch.effects.delay),
          }}
        >
          <EffectsVisual
            reverb={patch.effects.reverb}
            delay={patch.effects.delay}
          />
        </VisualModule>
      </div>
    </div>
  );
}
