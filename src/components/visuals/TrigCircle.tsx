'use client';

import { COLORS, VisualProps, num, fmt, shown, useSvgId, CanvasSvg } from './helpers';

export default function TrigCircle({ config, progress }: VisualProps) {
  const cx = 200;
  const cy = 150;
  const r = 100;

  let cos = num(config.cos, NaN);
  let sin = num(config.sin, NaN);
  const angleDeg = Number.isFinite(cos) && Number.isFinite(sin) ? NaN : num(config.angleDeg, 30);
  if (!Number.isFinite(cos) || !Number.isFinite(sin)) {
    const rad = (angleDeg * Math.PI) / 180;
    cos = Math.cos(rad);
    sin = Math.sin(rad);
  }
  const thetaRad = Math.atan2(sin, cos);
  const thetaDeg = Number.isFinite(angleDeg) ? angleDeg : (thetaRad * 180) / Math.PI;

  const px = cx + r * cos;
  const py = cy - r * sin;

  const arcStart = { x: cx + r, y: cy };
  const arcEnd = { x: px, y: py };
  const midAngle = thetaRad / 2;

  return (
    <CanvasSvg label="Circunferencia goniométrica">
      <line x1={cx - r - 20} y1={cy} x2={cx + r + 20} y2={cy} stroke={COLORS.axis} strokeWidth="1.5" />
      <line x1={cx} y1={cy - r - 20} x2={cx} y2={cy + r + 20} stroke={COLORS.axis} strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={COLORS.accent} strokeWidth="2" />
      <text x={cx + r + 24} y={cy + 4} fontSize="12" fill={COLORS.muted} textAnchor="start">
        1
      </text>
      <text x={cx + 4} y={cy - r - 26} fontSize="12" fill={COLORS.muted} textAnchor="start">
        1
      </text>
      {shown(progress, 2, 4) ? (
        <g>
          <line x1={cx} y1={cy} x2={px} y2={py} stroke={COLORS.highlight} strokeWidth="2.5" />
          <circle cx={px} cy={py} r="5" fill={COLORS.highlight} />
          <path d={`M ${arcStart.x} ${arcStart.y} A ${r} ${r} 0 0 0 ${arcEnd.x} ${arcEnd.y}`} fill="none" stroke={COLORS.highlight} strokeWidth="1.5" />
          <text x={cx + (r + 16) * Math.cos(midAngle)} y={cy - (r + 16) * Math.sin(midAngle)} fontSize="12" fill={COLORS.highlight} textAnchor="middle">
            {`θ = ${fmt(thetaDeg, 1)}°`}
          </text>
        </g>
      ) : null}
      {shown(progress, 3, 4) ? (
        <g>
          <line x1={px} y1={py} x2={px} y2={cy} stroke={COLORS.muted} strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={px} y1={py} x2={cx} y2={py} stroke={COLORS.muted} strokeWidth="1.5" strokeDasharray="5 4" />
          <line x1={cx} y1={cy} x2={px} y2={cy} stroke={COLORS.positive} strokeWidth="4" />
          <line x1={cx} y1={cy} x2={cx} y2={py} stroke={COLORS.accent} strokeWidth="4" />
        </g>
      ) : null}
      {shown(progress, 4, 4) ? (
        <g>
          <text x={px} y={cy + 20} fontSize="13" fill={COLORS.positive} textAnchor="middle">
            {`cos θ = ${fmt(cos)}`}
          </text>
          <text x={cx + 12} y={py} fontSize="13" fill={COLORS.accent} textAnchor="middle" dominantBaseline="middle">
            {`sin θ = ${fmt(sin)}`}
          </text>
        </g>
      ) : null}
    </CanvasSvg>
  );
}
