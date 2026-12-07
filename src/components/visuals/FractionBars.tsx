'use client';

import { COLORS, VisualProps, num, fmt, shown, CanvasSvg } from './helpers';

interface BarRow {
  label: string;
  rightText: string;
  shade: number;
  segments: number;
  caption?: string;
}

function buildRows(config: Record<string, any>): BarRow[] {
  const rows: BarRow[] = [];
  const clamp = (v: number) => Math.min(1, Math.max(0, v));

  if (Array.isArray(config.fractions)) {
    for (const f of config.fractions) {
      const n = num(f.n, 0);
      const d = num(f.d, 1);
      rows.push({
        label: 'Fracción',
        rightText: `${fmt(n)}/${fmt(d)}`,
        shade: clamp(d > 0 ? n / d : 0),
        segments: Math.max(2, Math.min(12, Math.round(d))),
      });
    }
    if (config.result) {
      const n = num(config.result.n, 0);
      const d = num(config.result.d, 1);
      rows.push({
        label: 'Resultado',
        rightText: `${fmt(n)}/${fmt(d)}`,
        shade: clamp(d > 0 ? n / d : 0),
        segments: Math.max(2, Math.min(12, Math.round(d))),
      });
    }
    if (config.expression) {
      rows[rows.length - 1].caption = String(config.expression);
    }
    return rows;
  }

  if (config.percent !== undefined) {
    const total = num(config.total, 100);
    const part = num(config.part, 0);
    const percent = num(config.percent, 0);
    rows.push({
      label: 'Total',
      rightText: `${fmt(part)} de ${fmt(total)} (${fmt(percent)} %)`,
      shade: clamp(percent / 100),
      segments: 10,
      caption: config.finalPrice !== undefined ? `Precio final: ${fmt(num(config.finalPrice))} €` : undefined,
    });
    return rows;
  }

  if (config.ratio !== undefined) {
    const known = (config.ratio.known ?? []) as any[];
    const unknown = num(config.ratio.unknown, 1);
    const result = num(config.result, 1);
    const values = [...known.map((k) => num(k, 1)), unknown, result];
    const maxV = Math.max(...values, 1);
    if (known.length >= 2) {
      rows.push({
        label: 'Relación conocida',
        rightText: `${fmt(num(known[0]))} → ${fmt(num(known[1]))}`,
        shade: clamp(num(known[1]) / maxV),
        segments: 4,
      });
    }
    rows.push({
      label: 'Valor buscado',
      rightText: `${fmt(unknown)} → ${fmt(result)}`,
      shade: clamp(result / maxV),
      segments: 4,
      caption: `Proporcionalidad directa: resultado = ${fmt(result)}`,
    });
    return rows;
  }

  if (config.inverse !== undefined) {
    const pairs = (config.pairs ?? []) as any[];
    const unknown = num(config.unknown, 1);
    const result = num(config.result, 1);
    const first = pairs[0] ?? {};
    const g1 = num(first.grifos ?? first.a, 1);
    const h1 = num(first.horas ?? first.b, 1);
    rows.push({
      label: 'Datos',
      rightText: `${fmt(g1)} grifos → ${fmt(h1)} h`,
      shade: 1,
      segments: 4,
      caption: `k = grifos × horas = ${fmt(g1 * h1)}`,
    });
    rows.push({
      label: 'Valor buscado',
      rightText: `${fmt(unknown)} grifos → ${fmt(result)} h`,
      shade: clamp(result / Math.max(h1, result, 1)),
      segments: 4,
      caption: 'Proporcionalidad inversa: a más grifos, menos horas',
    });
    return rows;
  }

  const order: [string, string][] = [
    ['innerResult', 'Paso intermedio'],
    ['intermediate', 'Paso intermedio'],
    ['simplified', 'Simplificado'],
    ['product', 'Producto'],
    ['result', 'Resultado'],
  ];
  for (const [key, label] of order) {
    const v = config[key];
    if (v && typeof v === 'object' && num(v.d, 0) > 0) {
      const n = num(v.n, 0);
      const d = num(v.d, 1);
      rows.push({
        label,
        rightText: `${fmt(n)}/${fmt(d)}`,
        shade: clamp(n / d),
        segments: Math.max(2, Math.min(12, Math.round(d))),
      });
    }
  }
  if (rows.length === 0) {
    rows.push({ label: String(config.expression ?? 'Operación'), rightText: '1', shade: 1, segments: 4 });
  }
  if (config.expression && rows.length > 0) {
    rows[rows.length - 1].caption = String(config.expression);
  }
  return rows;
}

export default function FractionBars({ config, progress }: VisualProps) {
  const rows = buildRows(config);
  const barX = 128;
  const barW = 248;
  const rowH = 44;
  const startY = 26;
  const W = 400;
  const H = startY + rows.length * rowH + 26;

  return (
    <CanvasSvg width={W} height={H} label="Barras de fracciones">
      {rows.map((row, i) => {
        const y = startY + i * rowH;
        const barH = 24;
        return (
          <g key={i} opacity={shown(progress, i + 1, rows.length) ? 1 : 0.25}>
            <text x={barX - 8} y={y + barH / 2 + 4} fontSize="12" fill={COLORS.text} textAnchor="end">
              {row.label}
            </text>
            <rect x={barX} y={y} width={barW} height={barH} rx="4" fill={COLORS.card} stroke={COLORS.border} strokeWidth="1" />
            {row.shade > 0 ? (
              <rect x={barX} y={y} width={Math.max(2, barW * row.shade)} height={barH} rx="4" fill={COLORS.positive} fillOpacity="0.85" />
            ) : null}
            {Array.from({ length: Math.max(0, row.segments - 1) }, (_, s) => (
              <line key={s} x1={barX + (barW * (s + 1)) / row.segments} y1={y} x2={barX + (barW * (s + 1)) / row.segments} y2={y + barH} stroke={COLORS.bg} strokeWidth="1.5" />
            ))}
            <text x={barX + barW + 10} y={y + barH / 2 + 4} fontSize="13" fill={COLORS.accent} textAnchor="start">
              {row.rightText}
            </text>
            {row.caption ? (
              <text x={barX + barW} y={y + barH + 14} fontSize="11" fill={COLORS.muted} textAnchor="end">
                {row.caption}
              </text>
            ) : null}
          </g>
        );
      })}
    </CanvasSvg>
  );
}
