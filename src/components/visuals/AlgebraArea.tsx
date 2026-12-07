'use client';

import { COLORS, VisualProps, num, fmt, shown, CanvasSvg } from './helpers';

export default function AlgebraArea({ config, progress }: VisualProps) {
  const a = num(config.a, 1);
  const b = num(config.b, 2);
  const side = a + b;
  const size = 220;
  const k = size / side;
  const cx = 200;
  const cy = 140;

  const left = cx - size / 2;
  const top = cy - size / 2;
  const aPx = a * k;
  const bPx = b * k;

  const region = (x: number, y: number, w: number, h: number, color: string) => (
    <rect x={x} y={y} width={w} height={h} fill={color} fillOpacity="0.55" stroke={COLORS.border} strokeWidth="1" />
  );

  return (
    <CanvasSvg label="Identidad notable (a+b)²">
      <rect x={left} y={top} width={size} height={size} fill={COLORS.card} stroke={COLORS.accent} strokeWidth="2.5" rx="4" />
      {shown(progress, 2, 3) ? (
        <g>
          {region(left, top, aPx, aPx, COLORS.positive)}
          {region(left + aPx, top, bPx, aPx, COLORS.accent)}
          {region(left, top + aPx, aPx, bPx, COLORS.accent)}
          {region(left + aPx, top + aPx, bPx, bPx, COLORS.secondary)}
        </g>
      ) : null}
      {shown(progress, 3, 3) ? (
        <g>
          <text x={left + aPx / 2} y={top + aPx / 2} fontSize="13" fill={COLORS.bg} textAnchor="middle" dominantBaseline="middle" fontWeight="bold">
            a²
          </text>
          <text x={left + aPx + bPx / 2} y={top + aPx / 2} fontSize="13" fill={COLORS.bg} textAnchor="middle" dominantBaseline="middle" fontWeight="bold">
            ab
          </text>
          <text x={left + aPx / 2} y={top + aPx + bPx / 2} fontSize="13" fill={COLORS.bg} textAnchor="middle" dominantBaseline="middle" fontWeight="bold">
            ab
          </text>
          <text x={left + aPx + bPx / 2} y={top + aPx + bPx / 2} fontSize="13" fill={COLORS.bg} textAnchor="middle" dominantBaseline="middle" fontWeight="bold">
            b²
          </text>
        </g>
      ) : null}
      <text x={left + aPx / 2} y={top + size + 16} fontSize="12" fill={COLORS.accent} textAnchor="middle">
        {`a = ${fmt(a)}`}
      </text>
      <text x={left + aPx + bPx / 2} y={top + size + 16} fontSize="12" fill={COLORS.secondary} textAnchor="middle">
        {`b = ${fmt(b)}`}
      </text>
      <text x={left - 14} y={top + aPx / 2} fontSize="12" fill={COLORS.accent} textAnchor="end" dominantBaseline="middle">
        {`a`}
      </text>
      <text x={left - 14} y={top + aPx + bPx / 2} fontSize="12" fill={COLORS.secondary} textAnchor="end" dominantBaseline="middle">
        {`b`}
      </text>
      {shown(progress, 3, 3) && config.expanded ? (
        <text x={cx} y={300 - 12} fontSize="12" fill={COLORS.muted} textAnchor="middle">
          {`(a+b)² = a² + 2ab + b² = ${String(config.expanded)}`}
        </text>
      ) : null}
    </CanvasSvg>
  );
}
