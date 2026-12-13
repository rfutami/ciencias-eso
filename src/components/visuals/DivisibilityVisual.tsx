'use client';

import { CanvasSvg, COLORS, VisualProps, fmt, num, shown } from './helpers';

const WIDTH = 400;
const AXIS_START = 110;
const AXIS_END = 360;

function unitSuffix(unit: unknown): string {
  return unit ? ` ${String(unit)}` : '';
}

function MultiplesMode({ config, progress }: VisualProps) {
  const values = Array.isArray(config.values)
    ? config.values.map((v: unknown) => num(v, 1)).filter((v: number) => v > 0)
    : [];
  const lcm = Math.max(1, num(config.lcm, 1));
  const suffix = unitSuffix(config.unit);
  const rowH = 48;
  const startY = 34;
  const height = startY + Math.max(1, values.length) * rowH + 44;

  return (
    <CanvasSvg width={WIDTH} height={height} label="Múltiplos y mínimo común múltiplo">
      {values.map((value, i) => {
        const y = startY + i * rowH;
        const count = Math.max(1, Math.round(lcm / value));
        return (
          <g key={i} opacity={shown(progress, i + 1, Math.max(1, values.length)) ? 1 : 0.3}>
            <text x={AXIS_START - 12} y={y + 16} fontSize="12" fill={COLORS.text} textAnchor="end">
              {`${fmt(value)}${suffix}`}
            </text>
            <line x1={AXIS_START} y1={y + 10} x2={AXIS_END} y2={y + 10} stroke={COLORS.axis} strokeWidth="1.5" />
            {Array.from({ length: count }, (_, k) => {
              const multiple = (k + 1) * value;
              const x = AXIS_START + ((AXIS_END - AXIS_START) * multiple) / lcm;
              const isCommon = multiple === lcm;
              return (
                <g key={k}>
                  <circle cx={x} cy={y + 10} r={isCommon ? 4 : 2.5} fill={isCommon ? COLORS.highlight : COLORS.accent} />
                  {count <= 8 ? (
                    <text x={x} y={y + 30} fontSize="9" fill={COLORS.muted} textAnchor="middle">
                      {fmt(multiple)}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>
        );
      })}
      <line
        x1={AXIS_END}
        y1={startY - 8}
        x2={AXIS_END}
        y2={startY + values.length * rowH - 8}
        stroke={COLORS.highlight}
        strokeWidth="2"
        strokeDasharray="4 3"
      />
      <text x={AXIS_END} y={startY + values.length * rowH + 24} fontSize="12" fill={COLORS.highlight} textAnchor="end">
        {`m.c.m. = ${fmt(lcm)}${suffix}`}
      </text>
    </CanvasSvg>
  );
}

function SegmentsMode({ config, progress }: VisualProps) {
  const lengths = Array.isArray(config.lengths)
    ? config.lengths.map((v: unknown) => num(v, 1)).filter((v: number) => v > 0)
    : [];
  const gcd = Math.max(1, num(config.gcd, 1));
  const counts = Array.isArray(config.counts) ? config.counts.map((v: unknown) => Math.max(1, Math.round(num(v, 1)))) : [];
  const suffix = unitSuffix(config.unit);
  const maxLength = Math.max(1, ...lengths);
  const barMaxW = AXIS_END - AXIS_START;
  const rowH = 60;
  const startY = 34;
  const height = startY + Math.max(1, lengths.length) * rowH + 40;

  return (
    <CanvasSvg width={WIDTH} height={height} label="Reparto en trozos iguales">
      {lengths.map((length, i) => {
        const y = startY + i * rowH;
        const barW = (barMaxW * length) / maxLength;
        const segments = counts[i] ?? Math.max(1, Math.round(length / gcd));
        return (
          <g key={i} opacity={shown(progress, i + 1, Math.max(1, lengths.length)) ? 1 : 0.3}>
            <text x={AXIS_START - 12} y={y + 18} fontSize="12" fill={COLORS.text} textAnchor="end">
              {`${fmt(length)}${suffix}`}
            </text>
            <rect
              x={AXIS_START}
              y={y + 4}
              width={barW}
              height={26}
              rx="4"
              fill={COLORS.card}
              stroke={COLORS.border}
              strokeWidth="1"
            />
            {Array.from({ length: Math.max(0, segments - 1) }, (_, s) => {
              const x = AXIS_START + (barW * (s + 1)) / segments;
              return (
                <line
                  key={s}
                  x1={x}
                  y1={y + 4}
                  x2={x}
                  y2={y + 30}
                  stroke={COLORS.accent}
                  strokeWidth="1.5"
                />
              );
            })}
            <text x={AXIS_START} y={y + 48} fontSize="10" fill={COLORS.muted}>
              {`${segments} trozos de ${fmt(gcd)}${suffix}`}
            </text>
          </g>
        );
      })}
      <text x={AXIS_END} y={startY + lengths.length * rowH + 24} fontSize="12" fill={COLORS.highlight} textAnchor="end">
        {`m.c.d. = ${fmt(gcd)}${suffix}`}
      </text>
    </CanvasSvg>
  );
}

export default function DivisibilityVisual(props: VisualProps) {
  if (props.config.mode === 'segments') {
    return <SegmentsMode {...props} />;
  }
  return <MultiplesMode {...props} />;
}
