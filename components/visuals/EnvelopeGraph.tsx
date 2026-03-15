'use client';

import { useEffect, useRef } from 'react';
import { setupCanvas, clearCanvas, COLORS } from './utils/canvas';

interface EnvelopeGraphProps {
  attack: number;
  decay: number;
  sustain: number;
  release: number;
}

export function EnvelopeGraph({ attack, decay, sustain, release }: EnvelopeGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = setupCanvas(canvas, 400, 200);
    if (!ctx) return;

    // Clear canvas
    clearCanvas(ctx, 400, 200);

    // Draw grid
    drawGrid(ctx);

    // Draw ADSR curve
    drawADSR(ctx, attack, decay, sustain, release);
  }, [attack, decay, sustain, release]);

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

  // Horizontal lines
  for (let y = 0; y <= 200; y += 50) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(400, y);
    ctx.stroke();
  }

  // Vertical lines
  for (let x = 0; x <= 400; x += 50) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 200);
    ctx.stroke();
  }

  ctx.restore();
}

function drawADSR(
  ctx: CanvasRenderingContext2D,
  attack: number,
  decay: number,
  sustain: number,
  release: number
) {
  const totalTime = attack + decay + 1 + release; // 1 second hold at sustain
  const padding = 20;
  const width = 400 - padding * 2;
  const height = 200 - padding * 2;

  // Calculate positions
  const attackX = padding + (attack / totalTime) * width;
  const decayX = padding + ((attack + decay) / totalTime) * width;
  const sustainX = padding + ((attack + decay + 1) / totalTime) * width;
  const releaseX = padding + width;

  const topY = padding;
  const sustainY = padding + (1 - sustain) * height;
  const bottomY = padding + height;

  // Draw envelope curve
  ctx.save();
  ctx.strokeStyle = COLORS.primary;
  ctx.lineWidth = 3;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(padding, bottomY);

  // Attack
  ctx.lineTo(attackX, topY);

  // Decay
  ctx.lineTo(decayX, sustainY);

  // Sustain
  ctx.lineTo(sustainX, sustainY);

  // Release
  ctx.lineTo(releaseX, bottomY);

  ctx.stroke();
  ctx.restore();

  // Draw labels
  ctx.save();
  ctx.fillStyle = COLORS.text;
  ctx.font = '10px monospace';
  ctx.textAlign = 'center';

  const labelY = bottomY + 15;
  ctx.fillText('A', (padding + attackX) / 2, labelY);
  ctx.fillText('D', (attackX + decayX) / 2, labelY);
  ctx.fillText('S', (decayX + sustainX) / 2, labelY);
  ctx.fillText('R', (sustainX + releaseX) / 2, labelY);

  ctx.restore();

  // Draw key points
  drawPoint(ctx, attackX, topY);
  drawPoint(ctx, decayX, sustainY);
  drawPoint(ctx, sustainX, sustainY);
}

function drawPoint(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.fillStyle = COLORS.accent;
  ctx.beginPath();
  ctx.arc(x, y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
