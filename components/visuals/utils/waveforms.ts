// Waveform generation functions

export type Waveform = 'saw' | 'square' | 'triangle' | 'sine';

export function generateWaveformPath(
  type: Waveform,
  width: number,
  height: number,
  amplitude: number = 1,
  phase: number = 0
): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  const centerY = height / 2;
  const steps = 200;

  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const t = (i / steps) * Math.PI * 2 + phase;
    let y = 0;

    switch (type) {
      case 'sine':
        y = Math.sin(t);
        break;
      case 'saw':
        y = 2 * (t / (2 * Math.PI) - Math.floor(t / (2 * Math.PI) + 0.5));
        break;
      case 'square':
        y = Math.sin(t) >= 0 ? 1 : -1;
        break;
      case 'triangle':
        y = 2 * Math.abs(2 * (t / (2 * Math.PI) - Math.floor(t / (2 * Math.PI) + 0.5))) - 1;
        break;
    }

    points.push({
      x,
      y: centerY - y * (height / 2) * amplitude * 0.8,
    });
  }

  return points;
}

export function drawWaveform(
  ctx: CanvasRenderingContext2D,
  points: { x: number; y: number }[],
  color: string,
  lineWidth: number = 2,
  alpha: number = 1
) {
  if (points.length === 0) return;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  ctx.stroke();
  ctx.restore();
}
