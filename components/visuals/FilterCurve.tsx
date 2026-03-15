'use client';

import { useEffect, useRef } from 'react';
import { setupCanvas, clearCanvas, COLORS } from './utils/canvas';

interface FilterCurveProps {
  type: 'lowpass' | 'highpass' | 'bandpass';
  cutoff: number;
  resonance: number;
}

export function FilterCurve({ type, cutoff, resonance }: FilterCurveProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = setupCanvas(canvas, 400, 200);
    if (!ctx) return;

    // Clear canvas
    clearCanvas(ctx, 400, 200);

    // Draw grid and labels
    drawFrequencyGrid(ctx);

    // Draw filter response curve
    drawFilterResponse(ctx, type, cutoff, resonance);
  }, [type, cutoff, resonance]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto rounded border border-gray-700"
    />
  );
}

function drawFrequencyGrid(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.3;

  // Horizontal lines (dB)
  for (let y = 0; y <= 200; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(400, y);
    ctx.stroke();
  }

  // Vertical lines (frequency)
  const freqMarkers = [100, 1000, 10000];
  freqMarkers.forEach(freq => {
    const x = freqToX(freq);
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 200);
    ctx.stroke();
  });

  ctx.restore();

  // Draw frequency labels
  ctx.save();
  ctx.fillStyle = COLORS.text;
  ctx.font = '9px monospace';
  ctx.textAlign = 'center';

  ctx.fillText('100', freqToX(100), 195);
  ctx.fillText('1k', freqToX(1000), 195);
  ctx.fillText('10k', freqToX(10000), 195);

  ctx.restore();
}

function freqToX(freq: number): number {
  // Log scale mapping: 20Hz -> 0, 20kHz -> 400
  const minFreq = Math.log10(20);
  const maxFreq = Math.log10(20000);
  const logFreq = Math.log10(freq);
  return ((logFreq - minFreq) / (maxFreq - minFreq)) * 400;
}

function drawFilterResponse(
  ctx: CanvasRenderingContext2D,
  type: 'lowpass' | 'highpass' | 'bandpass',
  cutoff: number,
  resonance: number
) {
  const points: { x: number; y: number }[] = [];
  const cutoffX = freqToX(cutoff);

  // Generate response curve
  for (let freq = 20; freq <= 20000; freq *= 1.05) {
    const x = freqToX(freq);
    let gain = 0;

    const ratio = freq / cutoff;
    const rolloff = 24; // dB/octave

    switch (type) {
      case 'lowpass':
        if (freq < cutoff) {
          gain = 1;
          // Resonance peak at cutoff
          if (freq > cutoff * 0.8) {
            gain += resonance * (1 - (cutoff - freq) / (cutoff * 0.2));
          }
        } else {
          gain = 1 / Math.pow(ratio, rolloff / 6);
        }
        break;

      case 'highpass':
        if (freq > cutoff) {
          gain = 1;
          // Resonance peak at cutoff
          if (freq < cutoff * 1.2) {
            gain += resonance * (1 - (freq - cutoff) / (cutoff * 0.2));
          }
        } else {
          gain = Math.pow(ratio, rolloff / 6);
        }
        break;

      case 'bandpass':
        const distance = Math.abs(Math.log2(freq / cutoff));
        gain = Math.exp(-distance * 2);
        // Resonance narrows the peak
        if (distance < 0.5) {
          gain += resonance * (1 - distance / 0.5);
        }
        break;
    }

    // Clamp and scale
    gain = Math.max(0, Math.min(2, gain));
    const y = 200 - (gain / 2) * 180 - 10;

    points.push({ x, y });
  }

  // Draw curve
  ctx.save();
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';

  // Gradient fill under curve
  const gradient = ctx.createLinearGradient(0, 0, 0, 200);
  gradient.addColorStop(0, COLORS.primary + '40');
  gradient.addColorStop(1, COLORS.primary + '00');

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  ctx.stroke();

  // Fill area under curve
  ctx.lineTo(400, 200);
  ctx.lineTo(0, 200);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.restore();

  // Draw cutoff marker
  ctx.save();
  ctx.strokeStyle = COLORS.accent;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.moveTo(cutoffX, 0);
  ctx.lineTo(cutoffX, 200);
  ctx.stroke();
  ctx.restore();
}
