'use client';

import { COLORS, VisualProps, num, fmt, shown, Arrow, ArrowMarker, useSvgId, CanvasSvg } from './helpers';

function WeightDiagram({ config, progress }: VisualProps) {
  const idP = useSvgId('wp');
  const idN = useSvgId('wn');
  const weightN = num(config.weightN, num(config.massKg, 1) * num(config.g, 10));
  const groundY = 245;
  const box = { x: 155, y: 160, w: 90, h: 56 };
  return (
    <CanvasSvg label="Diagrama de fuerzas: peso">
      <defs>
        <ArrowMarker id={idP} color={COLORS.negative} />
        <ArrowMarker id={idN} color={COLORS.positive} />
      </defs>
      <line x1="40" y1={groundY} x2="360" y2={groundY} stroke={COLORS.muted} strokeWidth="2" />
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" fill={COLORS.card} stroke={COLORS.accent} strokeWidth="2" />
      {shown(progress, 2, 3) ? (
        <Arrow from={{ x: 200, y: box.y + box.h }} to={{ x: 200, y: groundY - 6 }} color={COLORS.negative} markerId={idP} label={`P = m·g = ${fmt(weightN)} N`} labelOffset={{ dx: 74, dy: 0 }} fontSize={12} />
      ) : null}
      {shown(progress, 3, 3) ? (
        <Arrow from={{ x: 200, y: box.y }} to={{ x: 200, y: box.y - 48 }} color={COLORS.positive} markerId={idN} label="N" labelOffset={{ dx: 14, dy: 0 }} fontSize={12} />
      ) : null}
      <text x="200" y="284" fontSize="12" fill={COLORS.muted} textAnchor="middle">
        Cuerpo en reposo: P = N
      </text>
    </CanvasSvg>
  );
}

function SecondLawDiagram({ config, progress }: VisualProps) {
  const idF = useSvgId('sf');
  const idA = useSvgId('sa');
  const forceN = num(config.forceN, num(config.massKg, 1) * num(config.a, 2));
  const accel = num(config.a, 2);
  const groundY = 245;
  const box = { x: 130, y: 160, w: 90, h: 56 };
  return (
    <CanvasSvg label="Diagrama de fuerzas: segunda ley">
      <defs>
        <ArrowMarker id={idF} color={COLORS.accent} />
        <ArrowMarker id={idA} color={COLORS.highlight} />
      </defs>
      <line x1="40" y1={groundY} x2="360" y2={groundY} stroke={COLORS.muted} strokeWidth="2" />
      <rect x={box.x} y={box.y} width={box.w} height={box.h} rx="8" fill={COLORS.card} stroke={COLORS.accent} strokeWidth="2" />
      {shown(progress, 2, 3) ? (
        <Arrow from={{ x: box.x + box.w, y: box.y + box.h / 2 }} to={{ x: box.x + box.w + 85, y: box.y + box.h / 2 }} color={COLORS.accent} markerId={idF} label={`F = ${fmt(forceN)} N`} labelOffset={{ dx: 0, dy: -10 }} fontSize={12} />
      ) : null}
      {shown(progress, 3, 3) ? (
        <Arrow from={{ x: box.x + 10, y: box.y - 14 }} to={{ x: box.x + 60, y: box.y - 14 }} color={COLORS.highlight} markerId={idA} label={`a = ${fmt(accel)} m/s²`} labelOffset={{ dx: 0, dy: -10 }} fontSize={12} />
      ) : null}
      <text x="200" y="284" fontSize="12" fill={COLORS.muted} textAnchor="middle">
        F = m·a (2ª ley de Newton)
      </text>
    </CanvasSvg>
  );
}

function InclinedPlaneDiagram({ config, progress }: VisualProps) {
  const idP = useSvgId('ip');
  const idPx = useSvgId('ipx');
  const idPy = useSvgId('ipy');
  const idN = useSvgId('in');
  const idFr = useSvgId('ifr');

  const angleDeg = num(config.angleDeg, 30);
  const rad = (angleDeg * Math.PI) / 180;
  const massKg = num(config.massKg, 1);
  const g = num(config.g, 9.8);
  const weightN = num(config.weightN, massKg * g);
  const pxN = num(config.pxN, weightN * Math.sin(rad));
  const pyN = num(config.pyN, weightN * Math.cos(rad));
  const mu = num(config.mu, 0);
  const frictionN = num(config.frictionN, mu * pyN);

  const baseY = 245;
  const baseX = 40;
  const L = 300;
  const top = { x: baseX + L * Math.cos(rad), y: baseY - L * Math.sin(rad) };
  const mid = { x: baseX + (L / 2) * Math.cos(rad), y: baseY - (L / 2) * Math.sin(rad) };

  const dir = { x: Math.cos(rad), y: -Math.sin(rad) };
  const normal = { x: Math.sin(rad), y: Math.cos(rad) };

  const blockW = 64;
  const blockH = 40;

  return (
    <CanvasSvg label="Plano inclinado con fuerzas">
      <defs>
        <ArrowMarker id={idP} color={COLORS.negative} />
        <ArrowMarker id={idPx} color={COLORS.highlight} />
        <ArrowMarker id={idPy} color={COLORS.secondary} />
        <ArrowMarker id={idN} color={COLORS.positive} />
        <ArrowMarker id={idFr} color={COLORS.accent} />
      </defs>
      <polygon points={`${baseX},${baseY} ${top.x},${top.y} ${top.x},${baseY}`} fill={COLORS.card} fillOpacity="0.5" stroke={COLORS.muted} strokeWidth="1.5" />
      <line x1={baseX} y1={baseY} x2={top.x + 40} y2={baseY} stroke={COLORS.muted} strokeWidth="2" />
      <g transform={`rotate(${-angleDeg} ${mid.x} ${mid.y})`}>
        <rect x={mid.x - blockW / 2} y={mid.y - blockH / 2} width={blockW} height={blockH} rx="6" fill={COLORS.card} stroke={COLORS.accent} strokeWidth="2" />
      </g>
      {shown(progress, 2, 5) ? (
        <g>
          <path d={`M ${baseX + 46} ${baseY} A 46 46 0 0 0 ${baseX + 46 * Math.cos(rad)} ${baseY - 46 * Math.sin(rad)}`} fill="none" stroke={COLORS.highlight} strokeWidth="1.5" />
          <text x={baseX + 60} y={baseY - 14} fontSize="12" fill={COLORS.highlight}>
            {`θ = ${fmt(angleDeg)}°`}
          </text>
        </g>
      ) : null}
      {shown(progress, 3, 5) ? (
        <Arrow from={{ x: mid.x, y: mid.y }} to={{ x: mid.x, y: mid.y + 78 }} color={COLORS.negative} markerId={idP} label={`P = ${fmt(weightN)} N`} labelOffset={{ dx: 52, dy: 10 }} fontSize={12} />
      ) : null}
      {shown(progress, 4, 5) ? (
        <g>
          <Arrow from={{ x: mid.x, y: mid.y }} to={{ x: mid.x + 92 * dir.x, y: mid.y + 92 * dir.y }} color={COLORS.highlight} markerId={idPx} label={`Px = ${fmt(pxN)} N`} labelOffset={{ dx: 40 * normal.x, dy: 40 * normal.y }} fontSize={12} />
          <Arrow from={{ x: mid.x, y: mid.y }} to={{ x: mid.x + 46 * normal.x, y: mid.y + 46 * normal.y }} color={COLORS.secondary} markerId={idPy} label={`Py = ${fmt(pyN)} N`} labelOffset={{ dx: -34 * dir.x, dy: -34 * dir.y }} fontSize={12} />
        </g>
      ) : null}
      {shown(progress, 5, 5) ? (
        <g>
          <Arrow from={{ x: mid.x, y: mid.y }} to={{ x: mid.x - 52 * normal.x, y: mid.y - 52 * normal.y }} color={COLORS.positive} markerId={idN} label="N" labelOffset={{ dx: 18, dy: 10 }} fontSize={12} />
          {mu > 0 ? (
            <Arrow from={{ x: mid.x, y: mid.y }} to={{ x: mid.x - 80 * dir.x, y: mid.y - 80 * dir.y }} color={COLORS.accent} markerId={idFr} label={`Fr = ${fmt(frictionN)} N`} labelOffset={{ dx: 0, dy: 16 }} fontSize={12} />
          ) : null}
        </g>
      ) : null}
    </CanvasSvg>
  );
}

export default function FreeBodyDiagram({ config, progress }: VisualProps) {
  const kind = config.type as string | undefined;
  if (kind === 'weight') return <WeightDiagram config={config} progress={progress} />;
  if (kind === 'second_law') return <SecondLawDiagram config={config} progress={progress} />;
  if (kind === 'inclined_plane') return <InclinedPlaneDiagram config={config} progress={progress} />;
  return (
    <CanvasSvg label="Diagrama de fuerzas">
      <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
        Diagrama no disponible para esta configuración
      </text>
    </CanvasSvg>
  );
}
