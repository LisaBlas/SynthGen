'use client';

import { useEffect, useRef } from 'react';
import { setupCanvas, clearCanvas, COLORS } from './utils/canvas';

interface EffectsVisualProps {
  reverb: number;
  delay: number;
}

export function EffectsVisual({ reverb, delay }: EffectsVisualProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number>();
  const timeRef = useRef(0);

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

      // Draw divider
      ctx.save();
      ctx.strokeStyle = COLORS.grid;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(200, 0);
      ctx.lineTo(200, 200);
      ctx.stroke();
      ctx.restore();

      // Draw labels
      drawLabels(ctx);

      // Update time
      timeRef.current += 0.02;

      // Draw reverb visualization (left side)
      drawReverb(ctx, reverb, timeRef.current);

      // Draw delay visualization (right side)
      drawDelay(ctx, delay, timeRef.current);

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      isRunning = false;
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [reverb, delay]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-auto rounded border border-gray-700"
    />
  );
}

function drawLabels(ctx: CanvasRenderingContext2D) {
  ctx.save();
  ctx.fillStyle = COLORS.text;
  ctx.font = '11px monospace';
  ctx.textAlign = 'center';

  ctx.fillText('REVERB', 100, 20);
  ctx.fillText('DELAY', 300, 20);

  ctx.restore();
}

function drawReverb(ctx: CanvasRenderingContext2D, amount: number, time: number) {
  if (amount < 0.01) return;

  const centerX = 100;
  const centerY = 100;
  const numParticles = Math.floor(20 + amount * 30);

  ctx.save();

  for (let i = 0; i < numParticles; i++) {
    const angle = (i / numParticles) * Math.PI * 2 + time;
    const radius = 30 + Math.sin(time + i) * 20;
    const decay = 1 - (i / numParticles);
    const size = 2 + amount * 3 * decay;

    const x = centerX + Math.cos(angle) * radius * (1 + amount);
    const y = centerY + Math.sin(angle) * radius * (1 + amount * 0.5);

    ctx.fillStyle = COLORS.primary;
    ctx.globalAlpha = amount * decay * 0.6;

    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawDelay(ctx: CanvasRenderingContext2D, amount: number, time: number) {
  if (amount < 0.01) return;

  const startX = 220;
  const centerY = 100;
  const numEchoes = Math.ceil(1 + amount * 5);
  const spacing = 30;

  ctx.save();
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';

  // Draw impulse and echoes
  for (let i = 0; i < numEchoes; i++) {
    const x = startX + i * spacing;
    const decay = Math.pow(0.7, i);
    const height = 60 * decay * amount;

    // Animate pulse
    const pulse = Math.abs(Math.sin(time * 2 - i * 0.5));

    ctx.strokeStyle = COLORS.secondary;
    ctx.globalAlpha = decay * 0.8 * pulse;

    ctx.beginPath();
    ctx.moveTo(x, centerY - height);
    ctx.lineTo(x, centerY + height);
    ctx.stroke();

    // Draw dots
    ctx.fillStyle = COLORS.accent;
    ctx.globalAlpha = decay;
    ctx.beginPath();
    ctx.arc(x, centerY, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}
