'use client';

import { useId } from 'react';
import type { ReactNode } from 'react';

export const COLORS = {
  bg: '#0f172a',
  card: '#1e293b',
  border: '#334155',
  grid: '#1e293b',
  axis: '#475569',
  text: '#cbd5e1',
  muted: '#94a3b8',
  accent: '#38bdf8',
  secondary: '#a78bfa',
  highlight: '#fbbf24',
  positive: '#34d399',
  negative: '#f87171',
} as const;

export interface VisualProps {
  config: Record<string, any>;
  progress: number;
}

export function num(v: any, fallback = 0): number {
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : fallback;
}

export function fmt(n: number, decimals = 2): string {
  return String(Number(n.toFixed(decimals)));
}

export function shown(progress: number, phase: number, phases: number): boolean {
  if (phases <= 0) return true;
  return progress >= phase / phases;
}

export function useSvgId(prefix = 'insti'): string {
  return `${prefix}${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
}

export function CanvasSvg({
  width = 400,
  height = 300,
  label,
  children,
}: {
  width?: number;
  height?: number;
  label?: string;
  children: ReactNode;
}) {
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto block" role="img" aria-label={label ?? 'Visual'}>
      <rect x="0" y="0" width={width} height={height} fill={COLORS.bg} />
      {children}
    </svg>
  );
}

export interface Plot {
  x: (wx: number) => number;
  y: (wy: number) => number;
  W: number;
  H: number;
}

export function makePlot(
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  W = 400,
  H = 300,
  pad = 34
): Plot {
  const x = (wx: number) => pad + ((wx - xMin) / (xMax - xMin)) * (W - 2 * pad);
  const y = (wy: number) => H - pad - ((wy - yMin) / (yMax - yMin)) * (H - 2 * pad);
  return { x, y, W, H };
}

function niceStep(range: number): number {
  if (!Number.isFinite(range) || range <= 0) return 1;
  const raw = range / 10;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return nice * mag;
}

export function Frame({
  plot,
  xMin,
  xMax,
  yMin,
  yMax,
}: {
  plot: Plot;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}) {
  const elements: ReactNode[] = [];
  const xStep = niceStep(xMax - xMin);
  const yStep = niceStep(yMax - yMin);
  const xStart = Math.ceil(xMin / xStep) * xStep;
  const yStart = Math.ceil(yMin / yStep) * yStep;
  for (let gx = xStart; gx <= xMax; gx += xStep) {
    if (Math.abs(gx) < xStep / 2) continue;
    elements.push(
      <line
        key={`gx${gx}`}
        x1={plot.x(gx)}
        y1={plot.y(yMin)}
        x2={plot.x(gx)}
        y2={plot.y(yMax)}
        stroke={COLORS.grid}
        strokeWidth="1"
      />
    );
    if (plot.y(0) > 0 && plot.y(0) < plot.H) {
      elements.push(
        <text key={`lx${gx}`} x={plot.x(gx)} y={plot.y(0) + 14} fontSize="10" fill={COLORS.muted} textAnchor="middle">
          {Math.abs(gx - Math.round(gx)) < 1e-9 ? Math.round(gx) : fmt(gx, 1)}
        </text>
      );
    }
  }
  for (let gy = yStart; gy <= yMax; gy += yStep) {
    if (Math.abs(gy) < yStep / 2) continue;
    elements.push(
      <line
        key={`gy${gy}`}
        x1={plot.x(xMin)}
        y1={plot.y(gy)}
        x2={plot.x(xMax)}
        y2={plot.y(gy)}
        stroke={COLORS.grid}
        strokeWidth="1"
      />
    );
    if (plot.x(0) > 0 && plot.x(0) < plot.W) {
      elements.push(
        <text key={`ly${gy}`} x={plot.x(0) - 6} y={plot.y(gy) + 4} fontSize="10" fill={COLORS.muted} textAnchor="end">
          {Math.abs(gy - Math.round(gy)) < 1e-9 ? Math.round(gy) : fmt(gy, 1)}
        </text>
      );
    }
  }
  return (
    <g>
      {elements}
      <line x1={plot.x(xMin)} y1={plot.y(0)} x2={plot.x(xMax)} y2={plot.y(0)} stroke={COLORS.axis} strokeWidth="1.5" />
      <line x1={plot.x(0)} y1={plot.y(yMin)} x2={plot.x(0)} y2={plot.y(yMax)} stroke={COLORS.axis} strokeWidth="1.5" />
    </g>
  );
}

export function fitPoints(
  points: { x: number; y: number }[],
  W: number,
  H: number,
  margin = 42
): { x: (px: number) => number; y: (py: number) => number } {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const dx = maxX - minX || 1;
  const dy = maxY - minY || 1;
  const s = Math.min((W - 2 * margin) / dx, (H - 2 * margin) / dy);
  const ox = (W - dx * s) / 2 - minX * s;
  const oy = (H - dy * s) / 2 - minY * s;
  return { x: (px: number) => ox + px * s, y: (py: number) => oy + py * s };
}

export interface ArrowProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  color?: string;
  width?: number;
  markerId: string;
  dash?: boolean;
  label?: string;
  labelOffset?: { dx: number; dy: number };
  labelColor?: string;
  fontSize?: number;
}

export function Arrow({
  from,
  to,
  color = COLORS.accent,
  width = 2.5,
  markerId,
  dash = false,
  label,
  labelOffset = { dx: 0, dy: -8 },
  labelColor,
  fontSize = 13,
}: ArrowProps) {
  return (
    <g>
      <line
        x1={from.x}
        y1={from.y}
        x2={to.x}
        y2={to.y}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dash ? '6 4' : undefined}
        markerEnd={`url(#${markerId})`}
      />
      {label ? (
        <text
          x={from.x + (to.x - from.x) / 2 + labelOffset.dx}
          y={from.y + (to.y - from.y) / 2 + labelOffset.dy}
          fill={labelColor ?? color}
          fontSize={fontSize}
          textAnchor="middle"
        >
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function ArrowMarker({ id, color }: { id: string; color: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
    </marker>
  );
}

export function Dot({
  x,
  y,
  color = COLORS.highlight,
  r = 4,
  label,
  labelDx = 8,
  labelDy = -8,
  fontSize = 12,
}: {
  x: number;
  y: number;
  color?: string;
  r?: number;
  label?: string;
  labelDx?: number;
  labelDy?: number;
  fontSize?: number;
}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={color} />
      {label ? (
        <text x={x + labelDx} y={y + labelDy} fontSize={fontSize} fill={COLORS.text} textAnchor="start">
          {label}
        </text>
      ) : null}
    </g>
  );
}

export function OpenDot({ x, y, color = COLORS.highlight, r = 5 }: { x: number; y: number; color?: string; r?: number }) {
  return <circle cx={x} cy={y} r={r} fill={COLORS.bg} stroke={color} strokeWidth="2" />;
}
