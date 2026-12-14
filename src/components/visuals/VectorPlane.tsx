'use client';

import { COLORS, VisualProps, num, fmt, shown, makePlot, Frame, Dot, Arrow, ArrowMarker, useSvgId, CanvasSvg } from './helpers';

export default function VectorPlane({ config, progress }: VisualProps) {
  const kind = config.type as string | undefined;
  const plot = makePlot(-6, 6, -6, 6, 400, 300);
  const idA = useSvgId('va');
  const idB = useSvgId('vb');
  const idR = useSvgId('vr');
  const origin = { x: plot.x(0), y: plot.y(0) };

  const vecArrow = (v: { x: number; y: number }, color: string, markerId: string, label?: string) => {
    if (v.x === 0 && v.y === 0) return null;
    return (
      <Arrow
        from={{ x: origin.x, y: origin.y }}
        to={{ x: plot.x(v.x), y: plot.y(v.y) }}
        color={color}
        markerId={markerId}
        label={label}
        labelOffset={{ dx: 6, dy: -10 }}
        fontSize={12}
      />
    );
  };

  if (kind === 'complex') {
    const z = config.z ?? {};
    const re = num(z.re, 1);
    const im = num(z.im, 1);
    const modulus = num(config.modulus, Math.hypot(re, im));
    return (
      <CanvasSvg label="Número complejo en el plano">
        <defs>
          <ArrowMarker id={idA} color={COLORS.highlight} />
        </defs>
        <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
        {shown(progress, 2, 3) ? (
          <Arrow from={{ x: origin.x, y: origin.y }} to={{ x: plot.x(re), y: plot.y(im) }} color={COLORS.highlight} markerId={idA} label={`z = ${fmt(re)} + ${fmt(im)}i`} labelOffset={{ dx: 4, dy: -10 }} fontSize={12} />
        ) : null}
        {shown(progress, 3, 3) ? (
          <g>
            <line x1={plot.x(re)} y1={plot.y(im)} x2={plot.x(re)} y2={origin.y} stroke={COLORS.muted} strokeWidth="1.5" strokeDasharray="5 4" />
            <line x1={plot.x(re)} y1={plot.y(im)} x2={origin.x} y2={plot.y(im)} stroke={COLORS.muted} strokeWidth="1.5" strokeDasharray="5 4" />
            <text x={plot.x(re / 2)} y={origin.y + 18} fontSize="12" fill={COLORS.accent} textAnchor="middle">
              {`Re = ${fmt(re)}`}
            </text>
            <text x={origin.x + 10} y={plot.y(im / 2)} fontSize="12" fill={COLORS.secondary} textAnchor="middle">
              {`Im = ${fmt(im)}`}
            </text>
            <text x={plot.x(re / 2) - 6} y={plot.y(im / 2) - 6} fontSize="13" fill={COLORS.highlight} textAnchor="middle">
              {`|z| = ${fmt(modulus)}`}
            </text>
          </g>
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'vector') {
    const v = config.v ?? {};
    const vx = num(v.x, 1);
    const vy = num(v.y, 1);
    const modulus = num(config.modulus, Math.hypot(vx, vy));
    return (
      <CanvasSvg label="Vector en el plano">
        <defs>
          <ArrowMarker id={idA} color={COLORS.accent} />
        </defs>
        <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
        {shown(progress, 2, 3) ? (
          <Arrow from={{ x: origin.x, y: origin.y }} to={{ x: plot.x(vx), y: plot.y(vy) }} color={COLORS.accent} markerId={idA} label={`v = (${fmt(vx)}, ${fmt(vy)})`} labelOffset={{ dx: 4, dy: -10 }} fontSize={12} />
        ) : null}
        {shown(progress, 3, 3) ? (
          <g>
            <text x={plot.x(vx / 2)} y={origin.y + 18} fontSize="12" fill={COLORS.accent} textAnchor="middle">
              {`vx = ${fmt(vx)}`}
            </text>
            <text x={origin.x + 10} y={plot.y(vy / 2)} fontSize="12" fill={COLORS.secondary} textAnchor="middle">
              {`vy = ${fmt(vy)}`}
            </text>
            <text x={plot.x(vx / 2) - 8} y={plot.y(vy / 2) - 6} fontSize="13" fill={COLORS.highlight} textAnchor="middle">
              {`|v| = ${fmt(modulus)}`}
            </text>
          </g>
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'dot_product') {
    const u = config.u ?? {};
    const v = config.v ?? {};
    const ux = num(u.x, 1);
    const uy = num(u.y, 1);
    const vx = num(v.x, 1);
    const vy = num(v.y, 1);
    const dot = num(config.dot, ux * vx + uy * vy);
    return (
      <CanvasSvg label="Producto escalar">
        <defs>
          <ArrowMarker id={idA} color={COLORS.accent} />
          <ArrowMarker id={idB} color={COLORS.secondary} />
        </defs>
        <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
        {shown(progress, 2, 3) ? (
          <g>
            {vecArrow({ x: ux, y: uy }, COLORS.accent, idA, `u = (${fmt(ux)}, ${fmt(uy)})`)}
            {vecArrow({ x: vx, y: vy }, COLORS.secondary, idB, `v = (${fmt(vx)}, ${fmt(vy)})`)}
          </g>
        ) : null}
        {shown(progress, 3, 3) ? (
          <text x={plot.x(5)} y={plot.y(5)} fontSize="13" fill={COLORS.highlight} textAnchor="end">
            {`u · v = ${fmt(dot)}`}
          </text>
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'angle') {
    const u = config.u ?? {};
    const v = config.v ?? {};
    const ux = num(u.x, 1);
    const uy = num(u.y, 0);
    const vx = num(v.x, 1);
    const vy = num(v.y, 1);
    const angleDeg = num(config.angleDeg, 45);
    const a1 = (-Math.atan2(uy, ux) * 180) / Math.PI;
    const a2 = (-Math.atan2(vy, vx) * 180) / Math.PI;
    const R = 46;
    const sweep = a2 < a1 ? 0 : 1;
    return (
      <CanvasSvg label="Ángulo entre vectores">
        <defs>
          <ArrowMarker id={idA} color={COLORS.accent} />
          <ArrowMarker id={idB} color={COLORS.secondary} />
        </defs>
        <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
        {shown(progress, 2, 3) ? (
          <g>
            {vecArrow({ x: ux, y: uy }, COLORS.accent, idA, 'u')}
            {vecArrow({ x: vx, y: vy }, COLORS.secondary, idB, 'v')}
          </g>
        ) : null}
        {shown(progress, 3, 3) ? (
          <g>
            <path
              d={`M ${origin.x + R * Math.cos((a1 * Math.PI) / 180)} ${origin.y + R * Math.sin((a1 * Math.PI) / 180)} A ${R} ${R} 0 0 ${sweep} ${origin.x + R * Math.cos((a2 * Math.PI) / 180)} ${origin.y + R * Math.sin((a2 * Math.PI) / 180)}`}
              fill="none"
              stroke={COLORS.highlight}
              strokeWidth="1.5"
            />
            <text x={origin.x + 16} y={origin.y - 16} fontSize="13" fill={COLORS.highlight} textAnchor="middle">
              {`${fmt(angleDeg)}°`}
            </text>
          </g>
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'sum') {
    const u = config.u ?? {};
    const v = config.v ?? {};
    const ux = num(u.x, 1);
    const uy = num(u.y, 0);
    const vx = num(v.x, 0);
    const vy = num(v.y, 1);
    const res = config.resultant ?? {};
    const rx = num(res.x, ux + vx);
    const ry = num(res.y, uy + vy);
    const magnitude = num(config.magnitude, Math.hypot(rx, ry));
    return (
      <CanvasSvg label="Suma de vectores">
        <defs>
          <ArrowMarker id={idA} color={COLORS.accent} />
          <ArrowMarker id={idB} color={COLORS.secondary} />
          <ArrowMarker id={idR} color={COLORS.highlight} />
        </defs>
        <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
        {shown(progress, 2, 3) ? (
          <g>
            {vecArrow({ x: ux, y: uy }, COLORS.accent, idA, `F₁ = ${fmt(Math.hypot(ux, uy))} N`)}
            {vecArrow({ x: vx, y: vy }, COLORS.secondary, idB, `F₂ = ${fmt(Math.hypot(vx, vy))} N`)}
          </g>
        ) : null}
        {shown(progress, 3, 3) ? (
          <Arrow
            from={{ x: origin.x, y: origin.y }}
            to={{ x: plot.x(rx), y: plot.y(ry) }}
            color={COLORS.highlight}
            markerId={idR}
            label={`R = ${fmt(magnitude)} N`}
            labelOffset={{ dx: 8, dy: -12 }}
            fontSize={13}
          />
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'line') {
    const point = config.point ?? {};
    const direction = config.direction ?? {};
    const px = num(point.x, 0);
    const py = num(point.y, 0);
    const dx = num(direction.x, 1);
    const dy = num(direction.y, 1);
    const m = num(config.m, dy / dx);
    const n = num(config.n, py - m * px);
    const t1 = -6;
    const t2 = 6;
    const p1 = { x: px + t1 * dx, y: py + t1 * dy };
    const p2 = { x: px + t2 * dx, y: py + t2 * dy };
    return (
      <CanvasSvg label="Recta a partir de punto y vector director">
        <defs>
          <ArrowMarker id={idA} color={COLORS.accent} />
        </defs>
        <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
        {shown(progress, 2, 3) ? (
          <g>
            <line x1={plot.x(p1.x)} y1={plot.y(p1.y)} x2={plot.x(p2.x)} y2={plot.y(p2.y)} stroke={COLORS.accent} strokeWidth="2" />
            <Dot x={plot.x(px)} y={plot.y(py)} label={`P(${fmt(px)}, ${fmt(py)})`} />
            <Arrow from={{ x: plot.x(px), y: plot.y(py) }} to={{ x: plot.x(px + dx), y: plot.y(py + dy) }} color={COLORS.secondary} markerId={idA} label="v" labelOffset={{ dx: 10, dy: -10 }} fontSize={12} />
          </g>
        ) : null}
        {shown(progress, 3, 3) ? (
          <text x={plot.x(5)} y={plot.y(5)} fontSize="12" fill={COLORS.muted} textAnchor="end">
            {`m = ${fmt(m)} · n = ${fmt(n)}`}
          </text>
        ) : null}
      </CanvasSvg>
    );
  }

  return (
    <CanvasSvg label="Plano vectorial">
      <Frame plot={plot} xMin={-6} xMax={6} yMin={-6} yMax={6} />
      <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
        Plano no disponible para esta configuración
      </text>
    </CanvasSvg>
  );
}
