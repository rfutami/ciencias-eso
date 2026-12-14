'use client';

import { COLORS, VisualProps, num, fmt, shown, CanvasSvg } from './helpers';

interface StateBar {
  title: string;
  caption: string;
  segments: { label: string; value: number; color: string }[];
}

function buildStates(config: Record<string, any>): StateBar[] {
  const kind = config.type as string | undefined;
  const g = num(config.g, 10);
  const m = num(config.massKg, 1);

  if (kind === 'kinetic') {
    const e = num(config.energyJ, 0.5 * m * num(config.v, 0) * num(config.v, 0));
    return [
      {
        title: 'Energía cinética',
        caption: `Ec = ½·m·v² = ½·${fmt(m)}·${fmt(num(config.v))}² = ${fmt(e)} J`,
        segments: [{ label: 'Ec', value: e, color: COLORS.positive }],
      },
    ];
  }

  if (kind === 'potential') {
    const e = num(config.energyJ, m * g * num(config.h, 0));
    return [
      {
        title: `Energía potencial (h = ${fmt(num(config.h))} m)`,
        caption: `Ep = m·g·h = ${fmt(m)}·${fmt(g)}·${fmt(num(config.h))} = ${fmt(e)} J`,
        segments: [{ label: 'Ep', value: e, color: COLORS.accent }],
      },
    ];
  }

  if (kind === 'work') {
    const e = num(config.workJ, 0);
    return [
      {
        title: 'Trabajo',
        caption: `W = F·d·cos α = ${fmt(num(config.fN))}·${fmt(num(config.dM))}·cos(${fmt(num(config.angleDeg))}°) = ${fmt(e)} J`,
        segments: [{ label: 'W', value: e, color: COLORS.secondary }],
      },
    ];
  }

  if (kind === 'conservation') {
    const h = num(config.h, 0);
    const ep = m * g * h;
    return [
      {
        title: `A: arriba (h = ${fmt(h)} m)`,
        caption: `Ep = m·g·h = ${fmt(ep)} J · Ec = 0`,
        segments: [
          { label: 'Ep', value: ep, color: COLORS.accent },
          { label: 'Ec', value: 0, color: COLORS.positive },
        ],
      },
      {
        title: 'B: suelo',
        caption: `Ec = ${fmt(ep)} J · Ep = 0 (la energía se conserva)`,
        segments: [
          { label: 'Ep', value: 0, color: COLORS.accent },
          { label: 'Ec', value: ep, color: COLORS.positive },
        ],
      },
    ];
  }

  if (kind === 'power') {
    const workJ = num(config.workJ, 0);
    const timeS = num(config.timeS, 1);
    const powerW = num(config.powerW, workJ / Math.max(timeS, 1));
    return [
      {
        title: 'Trabajo',
        caption: `W = F·d = ${fmt(workJ)} J`,
        segments: [{ label: 'W', value: workJ, color: COLORS.secondary }],
      },
      {
        title: 'Potencia',
        caption: `P = W/t = ${fmt(workJ)}/${fmt(timeS)} = ${fmt(powerW)} W`,
        segments: [{ label: 'P', value: powerW, color: COLORS.highlight }],
      },
    ];
  }

  if (kind === 'electric') {
    const energyKwh = num(config.energyKwh, 0);
    const usefulKwh = num(config.usefulKwh, 0);
    const efficiencyPct = num(config.efficiencyPct, 0);
    return [
      {
        title: 'Energía consumida',
        caption: `E = P·t = ${fmt(energyKwh)} kWh`,
        segments: [{ label: 'E total', value: energyKwh, color: COLORS.accent }],
      },
      {
        title: 'Energía útil',
        caption: `Rendimiento = ${fmt(efficiencyPct)} %`,
        segments: [{ label: 'E útil', value: usefulKwh, color: COLORS.positive }],
      },
    ];
  }

  if (kind === 'heat') {
    const massKg = num(config.massKg, 1);
    const deltaT = num(config.deltaT, 0);
    const heatJ = num(config.heatJ, 0);
    return [
      {
        title: 'Calor transferido',
        caption: `Q = m·c·ΔT = ${fmt(massKg)}·4180·${fmt(deltaT)} = ${fmt(heatJ)} J`,
        segments: [{ label: 'Q', value: heatJ, color: COLORS.highlight }],
      },
    ];
  }

  if (kind === 'thermal_equilibrium') {
    const m1 = num(config.m1, 1);
    const t1 = num(config.t1, 0);
    const m2 = num(config.m2, 1);
    const t2 = num(config.t2, 0);
    const tf = num(config.tf, 0);
    const heatJ = num(config.heatJ, 0);
    return [
      {
        title: `Agua caliente (${fmt(m1)} kg)`,
        caption: `T1 = ${fmt(t1)} °C → Tf = ${fmt(tf)} °C (cede calor)`,
        segments: [{ label: 'T1', value: t1, color: COLORS.negative }],
      },
      {
        title: `Agua fría (${fmt(m2)} kg)`,
        caption: `T2 = ${fmt(t2)} °C → Tf = ${fmt(tf)} °C · Q = ${fmt(heatJ)} J`,
        segments: [{ label: 'T2', value: t2, color: COLORS.accent }],
      },
    ];
  }

  return [
    {
      title: 'Energía',
      caption: `E = ${fmt(num(config.energyJ, 10))} J`,
      segments: [{ label: 'E', value: num(config.energyJ, 10), color: COLORS.accent }],
    },
  ];
}

export default function EnergyBars({ config, progress }: VisualProps) {
  const states = buildStates(config);
  const maxTotal = Math.max(
    1,
    ...states.map((s) => s.segments.reduce((acc, seg) => acc + seg.value, 0))
  );
  const W = 400;
  const barX = 60;
  const barW = 320;
  const rowH = 96;
  const startY = 24;
  const H = startY + states.length * rowH + 20;

  return (
    <CanvasSvg width={W} height={H} label="Barras de energía">
      {states.map((state, i) => {
        const y = startY + i * rowH;
        const total = state.segments.reduce((acc, seg) => acc + seg.value, 0);
        let offset = 0;
        return (
          <g key={i} opacity={shown(progress, i + 1, states.length) ? 1 : 0.25}>
            <text x={barX} y={y + 14} fontSize="13" fill={COLORS.text} textAnchor="start" fontWeight="bold">
              {state.title}
            </text>
            {state.segments.map((seg, s) => {
              const w = total > 0 ? (seg.value / maxTotal) * barW : 0;
              const rect = (
                <rect
                  key={s}
                  x={barX + offset}
                  y={y + 24}
                  width={Math.max(w - 2, 0)}
                  height="30"
                  rx="4"
                  fill={seg.color}
                  fillOpacity="0.9"
                />
              );
              offset += w;
              return (
                <g key={s}>
                  {rect}
                  {w > 46 ? (
                    <text x={barX + offset - w / 2} y={y + 24 + 19} fontSize="12" fill={COLORS.bg} textAnchor="middle" fontWeight="bold">
                      {`${seg.label} = ${fmt(seg.value)} J`}
                    </text>
                  ) : null}
                </g>
              );
            })}
            <text x={barX} y={y + 70} fontSize="11" fill={COLORS.muted} textAnchor="start">
              {state.caption}
            </text>
          </g>
        );
      })}
    </CanvasSvg>
  );
}
