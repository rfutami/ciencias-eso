'use client';

import { CanvasSvg, COLORS, VisualProps, num } from './helpers';

function ShellsMode({ config }: VisualProps) {
  const symbol = config.symbol ? String(config.symbol) : '?';
  const shells = Array.isArray(config.shells)
    ? config.shells.map((v: unknown) => Math.max(0, Math.round(num(v, 0))))
    : [];
  const cx = 200;
  const cy = 150;

  return (
    <CanvasSvg width={400} height={300} label="Capas electrónicas del átomo">
      {shells.map((count: number, i: number) => {
        const radius = 44 + i * 28;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke={COLORS.border} strokeWidth="1.5" />
            {Array.from({ length: count }, (_, k) => {
              const angle = (2 * Math.PI * k) / count - Math.PI / 2;
              return (
                <circle
                  key={k}
                  cx={cx + radius * Math.cos(angle)}
                  cy={cy + radius * Math.sin(angle)}
                  r={3.5}
                  fill={COLORS.accent}
                />
              );
            })}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={22} fill={COLORS.card} stroke={COLORS.highlight} strokeWidth="2" />
      <text x={cx} y={cy + 5} fontSize="15" fill={COLORS.highlight} textAnchor="middle" fontWeight="bold">
        {symbol}
      </text>
      <text x={cx} y={290} fontSize="11" fill={COLORS.muted} textAnchor="middle">
        Capas electrónicas
      </text>
    </CanvasSvg>
  );
}

function BondMode({ config }: VisualProps) {
  const left = config.left ?? {};
  const right = config.right ?? {};
  const leftSymbol = left.symbol ? String(left.symbol) : '?';
  const rightSymbol = right.symbol ? String(right.symbol) : '?';
  const leftValence = Math.max(0, Math.round(num(left.valence, 0)));
  const rightValence = Math.max(0, Math.round(num(right.valence, 0)));
  const cy = 150;
  const leftX = 120;
  const rightX = 280;
  const atomR = 34;
  const dotR = 46;

  const drawValence = (cx: number, count: number, color: string) =>
    Array.from({ length: count }, (_, k) => {
      const angle = (2 * Math.PI * k) / count - Math.PI / 2;
      return (
        <circle
          key={k}
          cx={cx + dotR * Math.cos(angle)}
          cy={cy + dotR * Math.sin(angle)}
          r={3.5}
          fill={color}
        />
      );
    });

  return (
    <CanvasSvg width={400} height={300} label="Electrones de valencia de dos átomos">
      {drawValence(leftX, leftValence, COLORS.accent)}
      {drawValence(rightX, rightValence, COLORS.secondary)}
      <circle cx={leftX} cy={cy} r={atomR} fill={COLORS.card} stroke={COLORS.accent} strokeWidth="2" />
      <circle cx={rightX} cy={cy} r={atomR} fill={COLORS.card} stroke={COLORS.secondary} strokeWidth="2" />
      <text x={leftX} y={cy + 6} fontSize="18" fill={COLORS.accent} textAnchor="middle" fontWeight="bold">
        {leftSymbol}
      </text>
      <text x={rightX} y={cy + 6} fontSize="18" fill={COLORS.secondary} textAnchor="middle" fontWeight="bold">
        {rightSymbol}
      </text>
      <text x={200} y={278} fontSize="11" fill={COLORS.muted} textAnchor="middle">
        Electrones de valencia
      </text>
    </CanvasSvg>
  );
}

export default function AtomVisual(props: VisualProps) {
  if (props.config.mode === 'bond') {
    return <BondMode {...props} />;
  }
  return <ShellsMode {...props} />;
}
