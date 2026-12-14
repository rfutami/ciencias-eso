'use client';

import { COLORS, VisualProps, num, fmt, shown, makePlot, Frame, Dot, Arrow, ArrowMarker, useSvgId, CanvasSvg } from './helpers';

function MruSim({ config, progress }: VisualProps) {
  const v = num(config.v, 1);
  const t = num(config.t, 5);
  const x = num(config.x, v * t);
  const f = (tt: number) => v * tt;
  const xMin = 0;
  const xMax = t + 1.5;
  const yMin = 0;
  const yMax = Math.max(x * 1.2, 1);
  const plot = makePlot(xMin, xMax, yMin, yMax);
  const pts: string[] = [];
  for (let i = 0; i <= 80; i += 1) {
    const tt = (xMax * i) / 80;
    pts.push(`${plot.x(tt).toFixed(1)},${plot.y(f(tt)).toFixed(1)}`);
  }
  return (
    <CanvasSvg label="Movimiento rectilíneo uniforme">
      <Frame plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} />
      <polyline points={pts.join(' ')} fill="none" stroke={COLORS.accent} strokeWidth="2.5" />
      {shown(progress, 2, 3) ? <Dot x={plot.x(t)} y={plot.y(x)} label={`(t = ${fmt(t)} s, x = ${fmt(x)} m)`} labelDx={-130} labelDy={-8} /> : null}
      {shown(progress, 3, 3) ? (
        <text x={plot.x(xMax) - 6} y={plot.y(yMax) + 16} fontSize="12" fill={COLORS.muted} textAnchor="end">
          {`x = v·t = ${fmt(v)}·t`}
        </text>
      ) : null}
    </CanvasSvg>
  );
}

function MruaSim({ config, progress }: VisualProps) {
  const v0 = num(config.v0, 0);
  const a = num(config.a, 1);
  const t = num(config.t, 4);
  const v = num(config.v, v0 + a * t);
  const f = (tt: number) => v0 + a * tt;
  const xMin = 0;
  const xMax = t + 1.5;
  const yMin = 0;
  const yMax = Math.max(v * 1.2, 1);
  const plot = makePlot(xMin, xMax, yMin, yMax);
  const pts: string[] = [];
  for (let i = 0; i <= 80; i += 1) {
    const tt = (xMax * i) / 80;
    pts.push(`${plot.x(tt).toFixed(1)},${plot.y(f(tt)).toFixed(1)}`);
  }
  return (
    <CanvasSvg label="Movimiento rectilíneo uniformemente acelerado">
      <Frame plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} />
      <polyline points={pts.join(' ')} fill="none" stroke={COLORS.accent} strokeWidth="2.5" />
      {shown(progress, 2, 3) ? <Dot x={plot.x(t)} y={plot.y(v)} label={`(t = ${fmt(t)} s, v = ${fmt(v)} m/s)`} labelDx={-140} labelDy={-8} /> : null}
      {shown(progress, 3, 3) ? (
        <text x={plot.x(xMax) - 6} y={plot.y(yMax) + 16} fontSize="12" fill={COLORS.muted} textAnchor="end">
          {`v = v₀ + a·t = ${fmt(v0)} + ${fmt(a)}·t`}
        </text>
      ) : null}
    </CanvasSvg>
  );
}

function FreeFallSim({ config, progress }: VisualProps) {
  const idG = useSvgId('fg');
  const idV = useSvgId('fv');
  const g = num(config.g, 10);
  const t = num(config.t, 3);
  const v = num(config.v, g * t);
  const groundY = 255;
  const balls = [
    { x: 200, y: 55 },
    { x: 200, y: 135 },
    { x: 200, y: 215 },
  ];
  return (
    <CanvasSvg label="Caída libre">
      <defs>
        <ArrowMarker id={idG} color={COLORS.accent} />
        <ArrowMarker id={idV} color={COLORS.highlight} />
      </defs>
      <line x1="40" y1={groundY} x2="360" y2={groundY} stroke={COLORS.muted} strokeWidth="2" />
      {balls.map((b, i) => (
        <g key={i} opacity={shown(progress, i + 1, 3) ? 1 : 0.15}>
          <circle cx={b.x} cy={b.y} r="14" fill={COLORS.card} stroke={COLORS.accent} strokeWidth="2" />
        </g>
      ))}
      {shown(progress, 2, 3) ? (
        <Arrow from={{ x: 238, y: 62 }} to={{ x: 238, y: 122 }} color={COLORS.accent} markerId={idG} label={`g = ${fmt(g)} m/s²`} labelOffset={{ dx: 44, dy: 0 }} fontSize={12} />
      ) : null}
      {shown(progress, 3, 3) ? (
        <g>
          <Arrow from={{ x: 200, y: 229 }} to={{ x: 200, y: groundY - 4 }} color={COLORS.highlight} markerId={idV} label={`v = ${fmt(v)} m/s`} labelOffset={{ dx: 46, dy: 0 }} fontSize={12} />
          <text x="200" y="284" fontSize="12" fill={COLORS.muted} textAnchor="middle">
            {`v = g·t = ${fmt(g)}·${fmt(t)} = ${fmt(v)} m/s`}
          </text>
        </g>
      ) : null}
    </CanvasSvg>
  );
}

function ProjectileSim({ config, progress }: VisualProps) {
  const idV0 = useSvgId('pv');
  const angleDeg = num(config.angleDeg, 30);
  const rad = (angleDeg * Math.PI) / 180;
  const v0 = num(config.v0, 20);
  const g = num(config.g, 10);
  const v0x = num(config.v0x, v0 * Math.cos(rad));
  const v0y = num(config.v0y, v0 * Math.sin(rad));
  const timeFlight = num(config.timeFlight, (2 * v0y) / g);
  const range = num(config.range, v0x * timeFlight);
  const f = (x: number) => (v0y / v0x) * x - (g / (2 * v0x * v0x)) * x * x;
  const xMin = 0;
  const xMax = Math.max(range * 1.15, 1);
  const yMin = 0;
  const yMax = Math.max((v0y * v0y) / (2 * g) * 1.3, 1);
  const plot = makePlot(xMin, xMax, yMin, yMax, 400, 300, 40);
  const pts: string[] = [];
  for (let i = 0; i <= 100; i += 1) {
    const x = (range * i) / 100;
    pts.push(`${plot.x(x).toFixed(1)},${plot.y(f(x)).toFixed(1)}`);
  }
  return (
    <CanvasSvg label="Tiro parabólico">
      <Frame plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} />
      <polyline points={pts.join(' ')} fill="none" stroke={COLORS.accent} strokeWidth="2.5" />
      {shown(progress, 2, 3) ? (
        <Arrow
          from={{ x: plot.x(0), y: plot.y(0) }}
          to={{ x: plot.x(v0x * 0.12), y: plot.y(v0y * 0.12) }}
          color={COLORS.highlight}
          markerId={idV0}
          label={`v₀ = ${fmt(v0)} m/s`}
          labelOffset={{ dx: 8, dy: -12 }}
          fontSize={12}
        />
      ) : null}
      {shown(progress, 3, 3) ? (
        <g>
          <Dot x={plot.x(range)} y={plot.y(0)} label={`alcance = ${fmt(range)} m`} labelDx={-110} labelDy={-10} />
          <text x={plot.x(xMax) - 6} y={plot.y(yMax) + 16} fontSize="11" fill={COLORS.muted} textAnchor="end">
            {`t vuelo = ${fmt(timeFlight)} s`}
          </text>
        </g>
      ) : null}
    </CanvasSvg>
  );
}

function CircularSim({ config, progress }: VisualProps) {
  const idV = useSvgId('cv');
  const idA = useSvgId('ca');
  const radiusM = num(config.radiusM, 1);
  const cx = 200;
  const cy = 150;
  const orbitR = 78;
  const angle = -Math.PI / 4;
  const px = cx + orbitR * Math.cos(angle);
  const py = cy + orbitR * Math.sin(angle);
  const tx = -Math.sin(angle);
  const ty = Math.cos(angle);
  const ax = -Math.cos(angle);
  const ay = -Math.sin(angle);

  return (
    <CanvasSvg label="Movimiento circular uniforme">
      <defs>
        <ArrowMarker id={idV} color={COLORS.highlight} />
        <ArrowMarker id={idA} color={COLORS.negative} />
      </defs>
      <circle cx={cx} cy={cy} r={orbitR} fill="none" stroke={COLORS.border} strokeWidth="1.5" strokeDasharray="6 4" />
      <circle cx={cx} cy={cy} r={4} fill={COLORS.muted} />
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={COLORS.muted} strokeWidth="1.5" strokeDasharray="4 3" />
      <text x={(cx + px) / 2} y={(cy + py) / 2 - 8} fontSize="11" fill={COLORS.muted} textAnchor="middle">
        {`r = ${fmt(radiusM)} m`}
      </text>
      <circle cx={px} cy={py} r={7} fill={COLORS.accent} />
      {shown(progress, 2, 3) ? (
        <Arrow
          from={{ x: px, y: py }}
          to={{ x: px + tx * 56, y: py + ty * 56 }}
          color={COLORS.highlight}
          markerId={idV}
          label="v"
          labelOffset={{ dx: 6, dy: -8 }}
          fontSize={12}
        />
      ) : null}
      {shown(progress, 3, 3) ? (
        <Arrow
          from={{ x: px, y: py }}
          to={{ x: px + ax * 46, y: py + ay * 46 }}
          color={COLORS.negative}
          markerId={idA}
          label="a_c"
          labelOffset={{ dx: 6, dy: 12 }}
          fontSize={12}
        />
      ) : null}
      <text x={cx} y={cy - 10} fontSize="11" fill={COLORS.muted} textAnchor="middle">
        ω
      </text>
      <text x="200" y="284" fontSize="12" fill={COLORS.muted} textAnchor="middle">
        MCU: trayectoria circular
      </text>
    </CanvasSvg>
  );
}

export default function KinematicsSim({ config, progress }: VisualProps) {
  const kind = config.type as string | undefined;
  if (kind === 'mru') return <MruSim config={config} progress={progress} />;
  if (kind === 'mrua') return <MruaSim config={config} progress={progress} />;
  if (kind === 'free_fall') return <FreeFallSim config={config} progress={progress} />;
  if (kind === 'projectile') return <ProjectileSim config={config} progress={progress} />;
  if (kind === 'circular') return <CircularSim config={config} progress={progress} />;
  return (
    <CanvasSvg label="Cinemática">
      <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
        Simulación no disponible para esta configuración
      </text>
    </CanvasSvg>
  );
}
