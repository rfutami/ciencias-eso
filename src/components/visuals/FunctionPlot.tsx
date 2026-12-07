'use client';

import { COLORS, VisualProps, num, fmt, shown, makePlot, type Plot, Frame, Dot, OpenDot, useSvgId, CanvasSvg } from './helpers';

function sampleSegments(
  f: (x: number) => number,
  plot: Plot,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number
): string[] {
  const segs: string[] = [];
  let cur: string[] = [];
  const N = 160;
  for (let i = 0; i <= N; i += 1) {
    const wx = xMin + ((xMax - xMin) * i) / N;
    const wy = f(wx);
    const ok = Number.isFinite(wy) && wy >= yMin - 20 && wy <= yMax + 20;
    if (ok) {
      cur.push(`${plot.x(wx).toFixed(1)},${plot.y(wy).toFixed(1)}`);
    } else if (cur.length > 1) {
      segs.push(cur.join(' '));
      cur = [];
    } else {
      cur = [];
    }
  }
  if (cur.length > 1) segs.push(cur.join(' '));
  return segs;
}

function domainFor(f: (x: number) => number, xMin: number, xMax: number) {
  let yMin = Infinity;
  let yMax = -Infinity;
  for (let i = 0; i <= 120; i += 1) {
    const wx = xMin + ((xMax - xMin) * i) / 120;
    const wy = f(wx);
    if (Number.isFinite(wy)) {
      yMin = Math.min(yMin, wy);
      yMax = Math.max(yMax, wy);
    }
  }
  if (!Number.isFinite(yMin)) return { xMin, xMax, yMin: -5, yMax: 5 };
  yMin = Math.min(0, yMin);
  yMax = Math.max(0, yMax);
  const pad = Math.max((yMax - yMin) * 0.2, 0.6);
  return { xMin, xMax, yMin: yMin - pad, yMax: yMax + pad };
}

function parseLinear(inner: string): { a: number; b: number } | null {
  const m = inner.match(/^([+-]?\d*\.?\d*)x([+-]\d*\.?\d*)?$/);
  if (!m) return null;
  const a = m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : Number(m[1]);
  if (!Number.isFinite(a)) return null;
  const b = m[2] === undefined ? 0 : Number(m[2]);
  if (!Number.isFinite(b)) return null;
  return { a, b };
}

export function parsePolynomial(expr: string): ((x: number) => number) | null {
  const s = expr.replace(/\s+/g, '').toLowerCase();
  const prod = s.match(/^\((.+)\)\((.+)\)$/);
  if (prod) {
    const L = parseLinear(prod[1]);
    const R = parseLinear(prod[2]);
    if (!L || !R) return null;
    return (x) => L.a * R.a * x * x + (L.a * R.b + L.b * R.a) * x + L.b * R.b;
  }
  const terms = new Map<number, number>();
  const re = /([+-]?)(\d*\.?\d*)(x(?:\^(\d+))?)?/g;
  let m: RegExpExecArray | null;
  let pos = 0;
  while ((m = re.exec(s)) !== null) {
    const [full] = m;
    if (full === '') break;
    if (m.index !== pos) return null;
    pos = m.index + full.length;
    let coef = m[2] === '' ? 1 : Number(m[2]);
    if (!Number.isFinite(coef)) return null;
    if (m[1] === '-') coef = -coef;
    const pow = m[3] !== undefined ? (m[4] !== undefined ? Number(m[4]) : 1) : 0;
    if (!Number.isFinite(pow)) return null;
    terms.set(pow, (terms.get(pow) ?? 0) + coef);
  }
  if (pos !== s.length || terms.size === 0) return null;
  return (x) => {
    let y = 0;
    terms.forEach((c, p) => {
      y += c * Math.pow(x, p);
    });
    return y;
  };
}

function Curve({
  f,
  plot,
  xMin,
  xMax,
  yMin,
  yMax,
  color = COLORS.accent,
  width = 2.5,
  dash = false,
}: {
  f: (x: number) => number;
  plot: Plot;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  color?: string;
  width?: number;
  dash?: boolean;
}) {
  const segs = sampleSegments(f, plot, xMin, xMax, yMin, yMax);
  return (
    <g>
      {segs.map((pts, i) => (
        <polyline
          key={i}
          points={pts}
          fill="none"
          stroke={color}
          strokeWidth={width}
          strokeDasharray={dash ? '6 4' : undefined}
          strokeLinejoin="round"
        />
      ))}
    </g>
  );
}

export default function FunctionPlot({ config, progress }: VisualProps) {
  const uid = useSvgId('fn');
  const kind = config.type as string | undefined;

  if (kind === 'exponential') {
    const base = num(config.base, 2);
    const f = (x: number) => Math.pow(base, x);
    const xMin = -2;
    const xMax = 4;
    const target = config.target !== undefined ? num(config.target) : NaN;
    const dom = domainFor(f, xMin, xMax);
    if (Number.isFinite(target)) dom.yMax = Math.max(dom.yMax, target * 1.25);
    const plot = makePlot(dom.xMin, dom.xMax, dom.yMin, dom.yMax);
    const solution = config.solution !== undefined ? num(config.solution) : NaN;
    return (
      <CanvasSvg label={`Gráfica de y = ${base}^x`}>
        <Frame plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} />
        <Curve f={f} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.accent} />
        {shown(progress, 2, 3) && Number.isFinite(solution) && Number.isFinite(target) ? (
          <Dot x={plot.x(solution)} y={plot.y(target)} label={`(${fmt(solution)}, ${fmt(target)})`} />
        ) : null}
        {shown(progress, 3, 3) ? (
          <text x={plot.x(xMax) - 6} y={plot.y(dom.yMax) + 16} fontSize="13" fill={COLORS.accent} textAnchor="end">
            {`y = ${fmt(base)}^x`}
          </text>
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'rational') {
    const holeX = num(config.holeX, 1);
    const limitValue = num(config.limitValue, 1);
    const f = (x: number) => 1 / (x - holeX);
    const xMin = holeX - 5;
    const xMax = holeX + 5;
    const yMin = -6;
    const yMax = 6;
    const plot = makePlot(xMin, xMax, yMin, yMax);
    return (
      <CanvasSvg label="Función racional con discontinuidad evitable">
        <Frame plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} />
        <Curve f={f} plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} color={COLORS.accent} />
        {shown(progress, 2, 3) ? (
          <line
            x1={plot.x(xMin)}
            y1={plot.y(limitValue)}
            x2={plot.x(xMax)}
            y2={plot.y(limitValue)}
            stroke={COLORS.secondary}
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />
        ) : null}
        {shown(progress, 3, 3) ? (
          <g>
            <OpenDot x={plot.x(holeX)} y={plot.y(limitValue)} />
            <text x={plot.x(holeX) + 8} y={plot.y(limitValue) - 8} fontSize="12" fill={COLORS.highlight}>
              {`hueco en x = ${fmt(holeX)}`}
            </text>
          </g>
        ) : null}
      </CanvasSvg>
    );
  }

  if (kind === 'rational_limit') {
    const value = num(config.value, 1);
    const f = (x: number) => value + 1 / x;
    const xMin = 0.4;
    const xMax = 12;
    const yMin = value - 1.5;
    const yMax = value + 3;
    const plot = makePlot(xMin, xMax, yMin, yMax);
    return (
      <CanvasSvg label="Límite de una función racional en el infinito">
        <Frame plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} />
        <Curve f={f} plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} color={COLORS.accent} />
        {shown(progress, 2, 2) ? (
          <g>
            <line
              x1={plot.x(xMin)}
              y1={plot.y(value)}
              x2={plot.x(xMax)}
              y2={plot.y(value)}
              stroke={COLORS.secondary}
              strokeWidth="1.5"
              strokeDasharray="6 4"
            />
            <text x={plot.x(xMax) - 6} y={plot.y(value) - 8} fontSize="12" fill={COLORS.secondary} textAnchor="end">
              {`límite = ${fmt(value)}`}
            </text>
          </g>
        ) : null}
      </CanvasSvg>
    );
  }

  if (config.x0 !== undefined && config.slope !== undefined) {
    const a = num(config.a, 1);
    const b = num(config.b, 0);
    const c = num(config.c, 0);
    const x0 = num(config.x0);
    const fx0 = num(config.fx0, a * x0 * x0 + b * x0 + c);
    const slope = num(config.slope);
    const f = (x: number) => a * x * x + b * x + c;
    const tangent = (x: number) => slope * (x - x0) + fx0;
    const xMin = x0 - 4;
    const xMax = x0 + 4;
    const dom = domainFor((x) => Math.min(f(x), tangent(x)), xMin, xMax);
    const dom2 = domainFor((x) => Math.max(f(x), tangent(x)), xMin, xMax);
    dom.yMin = Math.min(dom.yMin, dom2.yMin);
    dom.yMax = Math.max(dom.yMax, dom2.yMax);
    const plot = makePlot(dom.xMin, dom.xMax, dom.yMin, dom.yMax);
    return (
      <CanvasSvg label="Parábola con recta tangente">
        <Frame plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} />
        <Curve f={f} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.accent} />
        {shown(progress, 2, 3) ? (
          <Curve f={tangent} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.positive} width={2} />
        ) : null}
        {shown(progress, 3, 3) ? (
          <Dot x={plot.x(x0)} y={plot.y(fx0)} label={`P(${fmt(x0)}, ${fmt(fx0)})`} labelDx={8} labelDy={-8} />
        ) : null}
      </CanvasSvg>
    );
  }

  if (config.f !== undefined) {
    const fParsed = parsePolynomial(String(config.f));
    const f = fParsed ?? ((x: number) => x * x);
    const point = config.point as { x?: any; slope?: any } | undefined;
    const x0 = point ? num(point.x, 3) : NaN;
    const xMin = Number.isFinite(x0) ? x0 - 4 : -5;
    const xMax = Number.isFinite(x0) ? x0 + 4 : 5;
    const dom = domainFor(f, xMin, xMax);
    if (Number.isFinite(x0)) {
      const slope = num(point?.slope, 0);
      const tangent = (x: number) => slope * (x - x0) + f(x0);
      const td = domainFor(tangent, xMin, xMax);
      dom.yMin = Math.min(dom.yMin, td.yMin);
      dom.yMax = Math.max(dom.yMax, td.yMax);
    }
    const plot = makePlot(dom.xMin, dom.xMax, dom.yMin, dom.yMax);
    return (
      <CanvasSvg label="Función y su derivada o recta tangente">
        <Frame plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} />
        <Curve f={f} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.accent} />
        {Number.isFinite(x0) && shown(progress, 2, 3) ? (
          <Curve
            f={(x) => num(point?.slope, 0) * (x - x0) + f(x0)}
            plot={plot}
            xMin={dom.xMin}
            xMax={dom.xMax}
            yMin={dom.yMin}
            yMax={dom.yMax}
            color={COLORS.positive}
            width={2}
          />
        ) : null}
        {Number.isFinite(x0) && shown(progress, 3, 3) ? (
          <Dot x={plot.x(x0)} y={plot.y(f(x0))} label={`x = ${fmt(x0)}`} />
        ) : null}
        {!Number.isFinite(x0) && config.fp !== undefined && shown(progress, 3, 3) ? (
          <text x={plot.x(dom.xMax) - 6} y={plot.y(dom.yMin) + 18} fontSize="12" fill={COLORS.muted} textAnchor="end">
            {`f'(x) = ${String(config.fp)}`}
          </text>
        ) : null}
      </CanvasSvg>
    );
  }

  if (config.left !== undefined && config.right !== undefined) {
    const lm = num(config.left.m, 0);
    const ln = num(config.left.n, 0);
    const rm = num(config.right.m, 0);
    const rn = num(config.right.n, 0);
    const solutionX = num(config.solutionX, 0);
    const f1 = (x: number) => lm * x + ln;
    const f2 = (x: number) => rm * x + rn;
    const xMin = solutionX - 5;
    const xMax = solutionX + 5;
    const d1 = domainFor(f1, xMin, xMax);
    const d2 = domainFor(f2, xMin, xMax);
    const dom = {
      xMin,
      xMax,
      yMin: Math.min(d1.yMin, d2.yMin),
      yMax: Math.max(d1.yMax, d2.yMax),
    };
    const plot = makePlot(dom.xMin, dom.xMax, dom.yMin, dom.yMax);
    return (
      <CanvasSvg label="Dos rectas con solución">
        <Frame plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} />
        <Curve f={f1} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.accent} />
        <Curve f={f2} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.secondary} width={2} />
        {shown(progress, 2, 2) ? (
          <Dot x={plot.x(solutionX)} y={plot.y(f1(solutionX))} label={`x = ${fmt(solutionX)}`} labelDx={8} labelDy={-8} />
        ) : null}
      </CanvasSvg>
    );
  }

  if (config.m !== undefined && config.n !== undefined) {
    const m = num(config.m, 0);
    const n = num(config.n, 0);
    const f = (x: number) => m * x + n;
    const point = config.point as { x?: any; y?: any } | undefined;
    const points = Array.isArray(config.points) ? (config.points as { x?: any; y?: any }[]) : [];
    let xMin = -6;
    let xMax = 6;
    if (point) {
      xMin = num(point.x, 0) - 5;
      xMax = num(point.x, 0) + 5;
    } else if (points.length >= 2) {
      const xs = points.map((p) => num(p.x, 0));
      xMin = Math.min(...xs) - 2;
      xMax = Math.max(...xs) + 2;
    }
    const dom = domainFor(f, xMin, xMax);
    const plot = makePlot(dom.xMin, dom.xMax, dom.yMin, dom.yMax);
    const phaseCount = point || points.length >= 2 ? 3 : 2;
    return (
      <CanvasSvg label="Recta">
        <Frame plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} />
        <Curve f={f} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.accent} />
        {points.length >= 2 && shown(progress, 2, phaseCount)
          ? points.map((p, i) => (
              <Dot
                key={i}
                x={plot.x(num(p.x, 0))}
                y={plot.y(num(p.y, 0))}
                label={`(${fmt(num(p.x, 0))}, ${fmt(num(p.y, 0))})`}
                labelDx={i === 0 ? -60 : 8}
                labelDy={-8}
              />
            ))
          : null}
        {point && shown(progress, 2, phaseCount) ? (
          <Dot x={plot.x(num(point.x, 0))} y={plot.y(num(point.y, 0))} label={`(${fmt(num(point.x, 0))}, ${fmt(num(point.y, 0))})`} />
        ) : null}
        {shown(progress, phaseCount, phaseCount) ? (
          <text x={plot.x(dom.xMax) - 6} y={plot.y(dom.yMin) + 18} fontSize="12" fill={COLORS.muted} textAnchor="end">
            {`y = ${m === 0 ? fmt(n) : `${fmt(m)}x ${n >= 0 ? '+' : '−'} ${fmt(Math.abs(n))}`}`}
          </text>
        ) : null}
      </CanvasSvg>
    );
  }

  if (config.solutionX !== undefined) {
    const solutionX = num(config.solutionX);
    const xMin = solutionX - 5;
    const xMax = solutionX + 5;
    const yMin = -5;
    const yMax = 5;
    const plot = makePlot(xMin, xMax, yMin, yMax);
    return (
      <CanvasSvg label="Solución de la ecuación">
        <Frame plot={plot} xMin={xMin} xMax={xMax} yMin={yMin} yMax={yMax} />
        {shown(progress, 2, 2) ? (
          <g>
            <line x1={plot.x(solutionX)} y1={plot.y(yMin)} x2={plot.x(solutionX)} y2={plot.y(yMax)} stroke={COLORS.positive} strokeWidth="2" strokeDasharray="6 4" />
            <Dot x={plot.x(solutionX)} y={plot.y(0)} label={`x = ${fmt(solutionX)}`} labelDx={8} labelDy={-8} />
          </g>
        ) : null}
      </CanvasSvg>
    );
  }

  if (config.a !== undefined) {
    const a = num(config.a, 1);
    const b = num(config.b, 0);
    const c = num(config.c, 0);
    const x1 = config.x1 !== undefined ? num(config.x1) : NaN;
    const x2 = config.x2 !== undefined ? num(config.x2) : NaN;
    const vertexX = config.vertexX !== undefined ? num(config.vertexX) : NaN;
    const vertexY = config.vertexY !== undefined ? num(config.vertexY) : NaN;
    const f = (x: number) => a * x * x + b * x + c;
    let xMin = -6;
    let xMax = 6;
    if (Number.isFinite(x1) && Number.isFinite(x2)) {
      xMin = Math.min(x1, x2) - 2.5;
      xMax = Math.max(x1, x2) + 2.5;
    } else if (Number.isFinite(vertexX)) {
      xMin = vertexX - 5;
      xMax = vertexX + 5;
    }
    const dom = domainFor(f, xMin, xMax);
    const plot = makePlot(dom.xMin, dom.xMax, dom.yMin, dom.yMax);
    const hasRoots = Number.isFinite(x1) || Number.isFinite(x2);
    const hasVertex = Number.isFinite(vertexX) && Number.isFinite(vertexY);
    const phases = 2 + (hasRoots ? 1 : 0) + (hasVertex ? 1 : 0);
    const rootsPhase = 2;
    const vertexPhase = hasRoots ? 3 : 2;
    return (
      <CanvasSvg label="Parábola">
        <Frame plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} />
        <Curve f={f} plot={plot} xMin={dom.xMin} xMax={dom.xMax} yMin={dom.yMin} yMax={dom.yMax} color={COLORS.accent} />
        {hasRoots && shown(progress, rootsPhase, phases) ? (
          <g>
            {Number.isFinite(x1) ? <Dot x={plot.x(x1)} y={plot.y(0)} label={`x₁ = ${fmt(x1)}`} labelDx={8} labelDy={18} /> : null}
            {Number.isFinite(x2) ? <Dot x={plot.x(x2)} y={plot.y(0)} label={`x₂ = ${fmt(x2)}`} labelDx={8} labelDy={18} /> : null}
          </g>
        ) : null}
        {hasVertex && shown(progress, vertexPhase, phases) ? (
          <g>
            <line x1={plot.x(vertexX)} y1={plot.y(dom.yMin)} x2={plot.x(vertexX)} y2={plot.y(dom.yMax)} stroke={COLORS.muted} strokeWidth="1.5" strokeDasharray="6 4" />
            <Dot x={plot.x(vertexX)} y={plot.y(vertexY)} label={`vértice (${fmt(vertexX)}, ${fmt(vertexY)})`} labelDx={8} labelDy={-8} />
          </g>
        ) : null}
        {shown(progress, phases, phases) ? (
          <text x={plot.x(dom.xMax) - 6} y={plot.y(dom.yMin) + 18} fontSize="12" fill={COLORS.muted} textAnchor="end">
            {`y = ${a === 1 ? '' : fmt(a)}x² ${b >= 0 ? '+' : '−'} ${fmt(Math.abs(b))}x ${c >= 0 ? '+' : '−'} ${fmt(Math.abs(c))}`}
          </text>
        ) : null}
      </CanvasSvg>
    );
  }

  return (
    <CanvasSvg label="Gráfica">
      <Frame plot={makePlot(-6, 6, -5, 5)} xMin={-6} xMax={6} yMin={-5} yMax={5} />
      <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
        Gráfica no disponible para esta configuración
      </text>
    </CanvasSvg>
  );
}
