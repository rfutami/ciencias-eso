'use client';

import { COLORS, VisualProps, fmt, shown, CanvasSvg } from './helpers';

function oxidationLabel(oxidation: any): string {
  const n = Number(oxidation);
  if (!Number.isFinite(n)) return String(oxidation ?? '');
  return n > 0 ? `+${fmt(n, 0)}` : fmt(n, 0);
}

export default function ChemistryStructure({ config, progress }: VisualProps) {
  const hasFormula = config.formula !== undefined && String(config.formula) !== '';
  const formula = hasFormula ? String(config.formula) : '';
  const name = config.name !== undefined ? String(config.name) : null;
  const elements = Array.isArray(config.elements) ? config.elements : [];

  const heading = hasFormula ? formula : (name ?? '?');
  const headingSize = heading.length > 14 ? 26 : heading.length > 10 ? 32 : hasFormula ? 44 : 34;

  const rows = elements.filter((e) => e && e.symbol !== undefined);
  const W = 400;
  const H = rows.length > 0 ? 150 + rows.length * 26 : 170;

  return (
    <CanvasSvg width={W} height={H} label="Estructura química">
      <text x={200} y={74} fontSize={headingSize} fill={COLORS.accent} textAnchor="middle" fontWeight="bold" fontFamily="Georgia, serif">
        {heading}
      </text>
      {hasFormula && name ? (
        <text x={200} y={104} fontSize="14" fill={COLORS.muted} textAnchor="middle">
          {name}
        </text>
      ) : null}
      {rows.length > 0 && shown(progress, 2, 2) ? (
        <g>
          {rows.map((e, i) => {
            const y = 140 + i * 26;
            const symbol = String(e.symbol);
            const count = Number(e.count);
            const oxidation = e.oxidation;
            return (
              <g key={i}>
                <text x={96} y={y} fontSize="14" fill={COLORS.text} textAnchor="end">
                  {symbol}
                </text>
                <text x={124} y={y} fontSize="14" fill={COLORS.text} textAnchor="start">
                  {`× ${Number.isFinite(count) ? fmt(count, 0) : 1}`}
                </text>
                <text x={210} y={y} fontSize="14" fill={COLORS.highlight} textAnchor="middle">
                  {`nº oxidación: ${oxidationLabel(oxidation)}`}
                </text>
              </g>
            );
          })}
          <text x={200} y={H - 12} fontSize="11" fill={COLORS.muted} textAnchor="middle">
            La suma de los números de oxidación debe ser 0
          </text>
        </g>
      ) : null}
    </CanvasSvg>
  );
}
