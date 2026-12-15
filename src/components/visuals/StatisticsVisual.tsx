'use client';

import { CanvasSvg, COLORS, VisualProps, num } from './helpers';

const PALETTE = [COLORS.accent, COLORS.secondary, COLORS.positive, COLORS.highlight, COLORS.negative];

function BarChart({ config }: VisualProps) {
  const labels: string[] = Array.isArray(config.labels) ? config.labels.map(String) : [];
  const counts: number[] = Array.isArray(config.counts)
    ? config.counts.map((v: unknown) => num(v, 0))
    : [];
  const title = config.title ? String(config.title) : '';
  const maxCount = Math.max(1, ...counts);
  const W = 400;
  const H = 280;
  const x0 = 40;
  const x1 = 380;
  const y0 = 60;
  const y1 = 220;
  const slot = (x1 - x0) / Math.max(1, labels.length);
  const barW = Math.min(60, slot * 0.6);

  return (
    <CanvasSvg width={W} height={H} label="Diagrama de barras">
      {title ? (
        <text x={200} y={28} fontSize="13" fill={COLORS.text} textAnchor="middle">
          {title}
        </text>
      ) : null}
      <line x1={x0} y1={y1} x2={x1} y2={y1} stroke={COLORS.axis} strokeWidth="1.5" />
      {labels.map((label, i) => {
        const count = counts[i] ?? 0;
        const h = (count / maxCount) * (y1 - y0);
        const cx = x0 + slot * (i + 0.5);
        return (
          <g key={i}>
            <rect
              x={cx - barW / 2}
              y={y1 - h}
              width={barW}
              height={Math.max(h, 0)}
              rx="4"
              fill={PALETTE[i % PALETTE.length]}
              fillOpacity="0.85"
            />
            <text x={cx} y={y1 - h - 6} fontSize="12" fill={COLORS.text} textAnchor="middle">
              {count}
            </text>
            <text x={cx} y={y1 + 18} fontSize="10" fill={COLORS.muted} textAnchor="middle">
              {label.length > 10 ? `${label.slice(0, 9)}…` : label}
            </text>
          </g>
        );
      })}
    </CanvasSvg>
  );
}

function Sectors({ config }: VisualProps) {
  const labels: string[] = Array.isArray(config.labels) ? config.labels.map(String) : [];
  const counts: number[] = Array.isArray(config.counts)
    ? config.counts.map((v: unknown) => num(v, 0))
    : [];
  const title = config.title ? String(config.title) : '';
  const total = counts.reduce((acc, v) => acc + v, 0) || 1;
  const cx = 140;
  const cy = 160;
  const R = 88;
  const slices = labels.map((label, i) => ({
    label,
    count: counts[i] ?? 0,
    startCount: counts.slice(0, i).reduce((acc, v) => acc + v, 0),
  }));

  return (
    <CanvasSvg width={400} height={300} label="Diagrama de sectores">
      {title ? (
        <text x={200} y={24} fontSize="13" fill={COLORS.text} textAnchor="middle">
          {title}
        </text>
      ) : null}
      {slices.map(({ count, startCount }, i) => {
        const start = -Math.PI / 2 + (startCount / total) * 2 * Math.PI;
        const end = -Math.PI / 2 + ((startCount + count) / total) * 2 * Math.PI;
        if (count <= 0) return null;
        const isFull = count === total;
        const x1 = cx + R * Math.cos(start);
        const y1 = cy + R * Math.sin(start);
        const x2 = cx + R * Math.cos(end);
        const y2 = cy + R * Math.sin(end);
        const large = end - start > Math.PI ? 1 : 0;
        const d = isFull
          ? `M ${cx - R} ${cy} A ${R} ${R} 0 1 1 ${cx + R} ${cy} A ${R} ${R} 0 1 1 ${cx - R} ${cy} Z`
          : `M ${cx} ${cy} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z`;
        return (
          <path
            key={i}
            d={d}
            fill={PALETTE[i % PALETTE.length]}
            fillOpacity="0.85"
            stroke={COLORS.bg}
            strokeWidth="1.5"
          />
        );
      })}
      {labels.map((label, i) => (
        <g key={i}>
          <rect x={250} y={70 + i * 28} width={12} height={12} rx="2" fill={PALETTE[i % PALETTE.length]} />
          <text x={268} y={81 + i * 28} fontSize="11" fill={COLORS.text}>
            {`${label} (${counts[i] ?? 0})`}
          </text>
        </g>
      ))}
    </CanvasSvg>
  );
}

function Outcomes({ config }: VisualProps) {
  const outcomes: string[] = Array.isArray(config.outcomes) ? config.outcomes.map(String) : [];
  const favorable: string[] = Array.isArray(config.favorable) ? config.favorable.map(String) : [];
  const title = config.title ? String(config.title) : '';
  const cols = Math.min(4, Math.max(1, outcomes.length));
  const rows = Math.max(1, Math.ceil(outcomes.length / cols));
  const boxW = 76;
  const boxH = 46;
  const gap = 10;
  const gridW = cols * boxW + (cols - 1) * gap;
  const startX = (400 - gridW) / 2;
  const startY = 60;
  const H = startY + rows * (boxH + gap) + 30;

  return (
    <CanvasSvg width={400} height={H} label="Resultados posibles">
      {title ? (
        <text x={200} y={28} fontSize="13" fill={COLORS.text} textAnchor="middle">
          {title}
        </text>
      ) : null}
      {outcomes.map((outcome, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = startX + col * (boxW + gap);
        const y = startY + row * (boxH + gap);
        const isFav = favorable.includes(outcome);
        return (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={boxW}
              height={boxH}
              rx="8"
              fill={isFav ? COLORS.positive : COLORS.card}
              fillOpacity={isFav ? 0.85 : 1}
              stroke={isFav ? COLORS.positive : COLORS.border}
              strokeWidth="1.5"
            />
            <text
              x={x + boxW / 2}
              y={y + boxH / 2 + 5}
              fontSize="12"
              fill={isFav ? COLORS.bg : COLORS.text}
              textAnchor="middle"
              fontWeight={isFav ? 'bold' : 'normal'}
            >
              {outcome}
            </text>
          </g>
        );
      })}
    </CanvasSvg>
  );
}

export default function StatisticsVisual(props: VisualProps) {
  if (props.config.mode === 'sectors') {
    return <Sectors {...props} />;
  }
  if (props.config.mode === 'outcomes') {
    return <Outcomes {...props} />;
  }
  if (props.config.mode === 'bar_chart') {
    return <BarChart {...props} />;
  }
  return (
    <CanvasSvg label="Estadística">
      <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
        Visual no disponible
      </text>
    </CanvasSvg>
  );
}
