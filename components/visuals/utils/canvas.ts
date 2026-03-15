// Shared canvas utilities

export const COLORS = {
  background: '#0a0a0f',
  primary: '#22d3ee',      // cyan-400
  secondary: '#3b82f6',    // blue-500
  grid: '#1f2937',         // gray-800
  text: '#9ca3af',         // gray-400
  accent: '#6366f1',       // indigo-500
};

export function clearCanvas(ctx: CanvasRenderingContext2D, width: number, height: number) {
  ctx.fillStyle = COLORS.background;
  ctx.fillRect(0, 0, width, height);
}

export function setupCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.scale(dpr, dpr);
  return ctx;
}
