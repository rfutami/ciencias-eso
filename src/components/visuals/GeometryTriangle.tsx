'use client';

import { COLORS, VisualProps, num, fmt, shown, fitPoints, CanvasSvg } from './helpers';

interface SideInfo {
  label: string;
  unknown: boolean;
}

function rightTriangleData(config: Record<string, any>): {
  horizontal: number;
  vertical: number;
  hyp: number;
  horizontalInfo: SideInfo;
  verticalInfo: SideInfo;
  hypInfo: SideInfo;
  showAngle: boolean;
} | null {
  const kind = config.type as string | undefined;
  if (kind === 'pythagoras') {
    const horizontal = num(config.legA, 3);
    const vertical = num(config.legB, 4);
    const hyp = num(config.hypotenuse, Math.hypot(horizontal, vertical));
    const find = config.find;
    return {
      horizontal,
      vertical,
      hyp,
      horizontalInfo: { label: fmt(horizontal), unknown: find === 'leg' && config.legA === undefined },
      verticalInfo: { label: fmt(vertical), unknown: find === 'leg' && config.legA !== undefined },
      hypInfo: { label: fmt(hyp), unknown: find === 'hypotenuse' },
      showAngle: false,
    };
  }
  if (kind === 'ladder') {
    const horizontal = num(config.base, 3);
    const vertical = num(config.height, 4);
    const hyp = num(config.hypotenuse, Math.hypot(horizontal, vertical));
    return {
      horizontal,
      vertical,
      hyp,
      horizontalInfo: { label: fmt(horizontal), unknown: false },
      verticalInfo: { label: fmt(vertical), unknown: true },
      hypInfo: { label: fmt(hyp), unknown: false },
      showAngle: false,
    };
  }
  if (config.opposite !== undefined || config.adjacent !== undefined) {
    const horizontal = num(config.adjacent, 4);
    const vertical = num(config.opposite, 3);
    const hyp = num(config.hypotenuse, Math.hypot(horizontal, vertical));
    return {
      horizontal,
      vertical,
      hyp,
      horizontalInfo: { label: fmt(horizontal), unknown: false },
      verticalInfo: { label: fmt(vertical), unknown: false },
      hypInfo: { label: fmt(hyp), unknown: false },
      showAngle: true,
    };
  }
  return null;
}

function RightTriangle({ config, progress }: VisualProps) {
  const data = rightTriangleData(config);
  if (!data) return null;
  const { horizontal: hx, vertical: vy, hyp, horizontalInfo, verticalInfo, hypInfo, showAngle } = data;

  const A = { x: 0, y: vy };
  const B = { x: hx, y: 0 };
  const C = { x: 0, y: 0 };
  const fit = fitPoints([A, B, C], 400, 300, 48);
  const px = (p: { x: number; y: number }) => ({ x: fit.x(p.x), y: fit.y(p.y) });
  const PA = px(A);
  const PB = px(B);
  const PC = px(C);

  const mid = (p1: { x: number; y: number }, p2: { x: number; y: number }) => ({
    x: (p1.x + p2.x) / 2,
    y: (p1.y + p2.y) / 2,
  });
  const legHMid = mid(PB, PC);
  const legVMid = mid(PA, PC);
  const hypMid = mid(PA, PB);

  const hypVec = { x: PB.x - PA.x, y: PB.y - PA.y };
  const hypLen = Math.hypot(hypVec.x, hypVec.y) || 1;
  const hypNormal = { x: -hypVec.y / hypLen, y: hypVec.x / hypLen };

  const squareColor = (side: string) =>
    side === 'h' ? COLORS.secondary : side === 'a' ? COLORS.positive : COLORS.accent;

  const drawSquare = (side: 'h' | 'a' | 'b', p1: { x: number; y: number }, p2: { x: number; y: number }, known: boolean) => {
    const color = squareColor(side);
    const v = { x: p2.x - p1.x, y: p2.y - p1.y };
    const n = { x: -v.y, y: v.x };
    const p3 = { x: p2.x + n.x, y: p2.y + n.y };
    const p4 = { x: p1.x + n.x, y: p1.y + n.y };
    const center = { x: (p1.x + p3.x) / 2, y: (p1.y + p3.y) / 2 };
    const name = side === 'h' ? 'c' : side === 'a' ? 'a' : 'b';
    const label = known ? `${name}² = ${fmt(side === 'h' ? hyp * hyp : side === 'a' ? hx * hx : vy * vy)}` : `${name}² = ?`;
    return (
      <g key={side}>
        <polygon
          points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}`}
          fill={color}
          fillOpacity="0.16"
          stroke={color}
          strokeWidth="1.5"
        />
        <text x={center.x} y={center.y} fontSize="12" fill={color} textAnchor="middle" dominantBaseline="middle">
          {label}
        </text>
      </g>
    );
  };

  const sideLabel = (midPoint: { x: number; y: number }, dx: number, dy: number, info: SideInfo, anchor: 'middle' | 'end' = 'middle') => (
    <text x={midPoint.x + dx} y={midPoint.y + dy} fontSize="14" fill={info.unknown ? COLORS.highlight : COLORS.text} textAnchor={anchor} fontWeight={info.unknown ? 'bold' : 'normal'}>
      {info.unknown ? '?' : info.label}
    </text>
  );

  return (
    <CanvasSvg label="Triángulo rectángulo">
      {shown(progress, 3, 4) ? (
        <g>
          {drawSquare('a', PB, PC, !horizontalInfo.unknown)}
          {drawSquare('b', PC, PA, !verticalInfo.unknown)}
        </g>
      ) : null}
      {shown(progress, 4, 4) ? drawSquare('h', PA, PB, !hypInfo.unknown) : null}
      <polygon points={`${PA.x},${PA.y} ${PB.x},${PB.y} ${PC.x},${PC.y}`} fill={COLORS.card} fillOpacity="0.35" stroke={COLORS.accent} strokeWidth="2.5" />
      {sideLabel(legHMid, 0, 22, horizontalInfo)}
      {sideLabel(legVMid, -12, 0, verticalInfo, 'end')}
      <text x={hypMid.x + hypNormal.x * 16} y={hypMid.y + hypNormal.y * 16} fontSize="14" fill={hypInfo.unknown ? COLORS.highlight : COLORS.text} textAnchor="middle" fontWeight={hypInfo.unknown ? 'bold' : 'normal'}>
        {hypInfo.unknown ? '?' : hypInfo.label}
      </text>
      {shown(progress, 2, 4) ? (
        <g>
          <rect x={PC.x + 4} y={PC.y + 4} width="12" height="12" fill="none" stroke={COLORS.muted} strokeWidth="1.5" transform={`rotate(180 ${PC.x + 10} ${PC.y + 10})`} />
        </g>
      ) : null}
      {showAngle && shown(progress, 2, 4) ? (
        <g>
          <path
            d={`M ${PB.x - 34} ${PB.y} A 34 34 0 0 0 ${PB.x - 34 * (hx / hyp)} ${PB.y - 34 * (vy / hyp)}`}
            fill="none"
            stroke={COLORS.highlight}
            strokeWidth="2"
          />
          <text x={PB.x - 46} y={PB.y + 4} fontSize="14" fill={COLORS.highlight} textAnchor="middle">
            α
          </text>
        </g>
      ) : null}
    </CanvasSvg>
  );
}

function LawOfCosines({ config, progress }: VisualProps) {
  const b = num(config.b, 5);
  const c = num(config.c, 5);
  const angleADeg = num(config.angleADeg, 60);
  const a = num(config.a, Math.sqrt(b * b + c * c - 2 * b * c * Math.cos((angleADeg * Math.PI) / 180)));
  const rad = (angleADeg * Math.PI) / 180;
  const A = { x: 0, y: 0 };
  const B = { x: c, y: 0 };
  const C = { x: b * Math.cos(rad), y: b * Math.sin(rad) };
  const fit = fitPoints([A, B, C], 400, 300, 46);
  const PA = { x: fit.x(A.x), y: fit.y(A.y) };
  const PB = { x: fit.x(B.x), y: fit.y(B.y) };
  const PC = { x: fit.x(C.x), y: fit.y(C.y) };

  const midAB = { x: (PA.x + PB.x) / 2, y: (PA.y + PB.y) / 2 };
  const midAC = { x: (PA.x + PC.x) / 2, y: (PA.y + PC.y) / 2 };
  const midBC = { x: (PB.x + PC.x) / 2, y: (PB.y + PC.y) / 2 };

  const vAC = { x: PC.x - PA.x, y: PC.y - PA.y };
  const lAC = Math.hypot(vAC.x, vAC.y) || 1;
  const nAC = { x: vAC.y / lAC, y: -vAC.x / lAC };
  const vBC = { x: PC.x - PB.x, y: PC.y - PB.y };
  const lBC = Math.hypot(vBC.x, vBC.y) || 1;
  const nBC = { x: vBC.y / lBC, y: -vBC.x / lBC };

  const arcRadius = 40;

  return (
    <CanvasSvg label="Teorema del coseno">
      <polygon points={`${PA.x},${PA.y} ${PB.x},${PB.y} ${PC.x},${PC.y}`} fill={COLORS.card} fillOpacity="0.35" stroke={COLORS.accent} strokeWidth="2.5" />
      <text x={midAB.x} y={midAB.y + 20} fontSize="14" fill={COLORS.text} textAnchor="middle">
        {`c = ${fmt(c)}`}
      </text>
      <text x={midAC.x + nAC.x * 16} y={midAC.y + nAC.y * 16} fontSize="14" fill={COLORS.text} textAnchor="middle">
        {`b = ${fmt(b)}`}
      </text>
      {shown(progress, 2, 3) ? (
        <text x={midBC.x + nBC.x * 16} y={midBC.y + nBC.y * 16} fontSize="14" fill={COLORS.highlight} textAnchor="middle" fontWeight="bold">
          {`a = ?`}
        </text>
      ) : null}
      {shown(progress, 2, 3) ? (
        <g>
          <path
            d={`M ${PA.x + arcRadius} ${PA.y} A ${arcRadius} ${arcRadius} 0 0 0 ${PA.x + arcRadius * Math.cos(rad)} ${PA.y + arcRadius * Math.sin(rad)}`}
            fill="none"
            stroke={COLORS.highlight}
            strokeWidth="2"
          />
          <text x={PA.x + (arcRadius + 14) * Math.cos(rad / 2)} y={PA.y + (arcRadius + 14) * Math.sin(rad / 2) + 4} fontSize="13" fill={COLORS.highlight} textAnchor="middle">
            {`A = ${fmt(angleADeg)}°`}
          </text>
        </g>
      ) : null}
      {shown(progress, 3, 3) ? (
        <text x={200} y={286} fontSize="12" fill={COLORS.muted} textAnchor="middle">
          {`a² = b² + c² − 2·b·c·cos A = ${fmt(a * a)} ⇒ a = ${fmt(a)}`}
        </text>
      ) : null}
    </CanvasSvg>
  );
}

export default function GeometryTriangle({ config, progress }: VisualProps) {
  if (config.type === 'law_of_cosines') {
    return <LawOfCosines config={config} progress={progress} />;
  }
  const data = rightTriangleData(config);
  if (!data) {
    return (
      <CanvasSvg label="Triángulo">
        <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
          Triángulo no disponible para esta configuración
        </text>
      </CanvasSvg>
    );
  }
  return <RightTriangle config={config} progress={progress} />;
}
