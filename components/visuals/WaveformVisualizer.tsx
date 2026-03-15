'use client';

import { useEffect, useRef } from 'react';
import { setupCanvas, clearCanvas, COLORS } from './utils/canvas';
import { generateWaveformPath, drawWaveform, type Waveform } from './utils/waveforms';

interface WaveformVisualizerProps {
  waveform: Waveform;
  unisonVoices: number;
  detune: number;
  level: number;
}

export function WaveformVisualizer({
  waveform,
  unisonVoices,
  detune,
  level
}: WaveformVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const phaseRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = setupCanvas(canvas, 400, 200);
    if (!ctx) return;

    let isRunning = true;

    function animate() {
      if (!canvas || !ctx || !isRunning) return;

      // Clear canvas
      clearCanvas(ctx, 400, 200);

      // Draw grid
      drawGrid(ctx);

      // Update phase for subtle animation
      phaseRef.current += 0.01;

      // Draw main waveform
      const mainPath = generateWaveformPath(
        waveform,
        400,
        200,
        level,
        phaseRef.current
      );

      // Draw unison voices if more than 1
      if (unisonVoices > 1) {
        for (let i = 0; i < unisonVoices; i++) {
          const detuneOffset = (i - (unisonVoices - 1) / 2) * detune * 0.1;
          const voicePath = generateWaveformPath(
            waveform,
            400,
            200,
            level,
            phaseRef.current + detuneOffset
          );

          // Faded voices
          const alpha = i === Math.floor(unisonVoices / 2) ? 1 : 0.3;
          const color = i === Math.floor(unisonVoices / 2) ? COLORS.primary : COLORS.secondary;

          drawWaveform(ctx, voicePath, color, 2, alpha);
        }
      } else {
        drawWaveform(ctx, mainPath, COLORS.primary, 2, 1);
      }

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      isRunning = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [waveform, unisonVoices, detune, level]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto rounded border border-gray-700"
    />
  );
}

function drawGrid(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.strokeStyle = COLORS.grid;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.3;

  // Horizontal center line
  ctx.beginPath();
  ctx.moveTo(0, 100);
  ctx.lineTo(400, 100);
  ctx.stroke();

  // Vertical divisions
  for (let x = 0; x <= 400; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 200);
    ctx.stroke();
  }

  ctx.restore();
}
