'use client';

import { COLORS, VisualProps, num, fmt, shown, ArrowMarker, useSvgId, CanvasSvg } from './helpers';

function Card({
  x,
  y,
  w = 108,
  h = 62,
  lines,
  highlight = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  lines: string[];
  highlight?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="10"
        fill={COLORS.card}
        stroke={highlight ? COLORS.highlight : COLORS.border}
        strokeWidth={highlight ? 2.5 : 1.5}
      />
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={y + 22 + i * 20} fontSize="12.5" fill={COLORS.text} textAnchor="middle">
          {l}
        </text>
      ))}
    </g>
  );
}

function ArrowBetween({ x1, x2, y, markerId, label }: { x1: number; x2: number; y: number; markerId: string; label?: string }) {
  return (
    <g>
      <line x1={x1} y1={y} x2={x2 - 4} y2={y} stroke={COLORS.muted} strokeWidth="2" markerEnd={`url(#${markerId})`} />
      {label ? (
        <text x={(x1 + x2) / 2} y={y - 8} fontSize="11" fill={COLORS.muted} textAnchor="middle">
          {label}
        </text>
      ) : null}
    </g>
  );
}

export default function ChemistryReaction({ config, progress }: VisualProps) {
  const kind = config.type as string | undefined;
  const id = useSvgId('ch');

  if (kind === 'moles') {
    const massG = num(config.massG, 0);
    const molarMass = num(config.molarMass, 1);
    const nMol = num(config.nMol, massG / molarMass);
    const y = 80;
    return (
      <CanvasSvg height={240} label="Cálculo de moles">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <Card x={34} y={y} lines={[`m = ${fmt(massG)} g`]} />
        <Card x={204} y={y} lines={[`M = ${fmt(molarMass)}`, 'g/mol']} />
        {shown(progress, 2, 3) ? <ArrowBetween x1={146} x2={200} y={y + 31} markerId={id} label="÷" /> : null}
        {shown(progress, 3, 3) ? (
          <g>
            <ArrowBetween x1={316} x2={330} y={y + 31} markerId={id} label="=" />
            <Card x={242} y={y} lines={[`n = ${fmt(nMol)} mol`]} highlight />
          </g>
        ) : null}
        <text x="200" y="198" fontSize="13" fill={COLORS.muted} textAnchor="middle">
          n = m / M
        </text>
      </CanvasSvg>
    );
  }

  if (kind === 'mass') {
    const nMol = num(config.nMol, 0);
    const molarMass = num(config.molarMass, 1);
    const massG = num(config.massG, nMol * molarMass);
    const y = 80;
    return (
      <CanvasSvg height={240} label="Cálculo de masa">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <Card x={34} y={y} lines={[`n = ${fmt(nMol)} mol`]} />
        <Card x={204} y={y} lines={[`M = ${fmt(molarMass)}`, 'g/mol']} />
        {shown(progress, 2, 3) ? <ArrowBetween x1={146} x2={200} y={y + 31} markerId={id} label="×" /> : null}
        {shown(progress, 3, 3) ? (
          <g>
            <ArrowBetween x1={316} x2={330} y={y + 31} markerId={id} label="=" />
            <Card x={242} y={y} lines={[`m = ${fmt(massG)} g`]} highlight />
          </g>
        ) : null}
        <text x="200" y="198" fontSize="13" fill={COLORS.muted} textAnchor="middle">
          m = n · M
        </text>
      </CanvasSvg>
    );
  }

  if (kind === 'ideal_gas') {
    const pAtm = num(config.pAtm, 0);
    const vL = num(config.vL, 0);
    const tK = num(config.tK, 0);
    const r = num(config.r, 0.082);
    const nMol = num(config.nMol, (pAtm * vL) / (r * tK));
    const y = 80;
    return (
      <CanvasSvg height={240} label="Gas ideal">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <Card x={24} y={y} w={118} lines={[`P·V = ${fmt(pAtm)}·${fmt(vL)}`, `= ${fmt(pAtm * vL)}`]} />
        <Card x={196} y={y} w={124} lines={[`R·T = ${fmt(r)}·${fmt(tK)}`, `= ${fmt(r * tK)}`]} />
        {shown(progress, 2, 3) ? <ArrowBetween x1={146} x2={192} y={y + 31} markerId={id} label="÷" /> : null}
        {shown(progress, 3, 3) ? (
          <g>
            <ArrowBetween x1={324} x2={334} y={y + 31} markerId={id} label="=" />
            <Card x={246} y={y} w={110} lines={[`n = ${fmt(nMol)} mol`]} highlight />
          </g>
        ) : null}
        <text x="200" y="198" fontSize="13" fill={COLORS.muted} textAnchor="middle">
          PV = nRT ⇒ n = PV / RT
        </text>
      </CanvasSvg>
    );
  }

  if (kind === 'limiting') {
    const nH2 = num(config.nH2Mol, 0);
    const nO2 = num(config.nO2Mol, 0);
    const waterMol = num(config.waterMol, nH2);
    const limiting = String(config.limiting ?? 'H2');
    const y = 80;
    return (
      <CanvasSvg height={240} label="Reactivo limitante">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <Card x={30} y={y} lines={[`H₂`, `${fmt(nH2)} mol`]} highlight={limiting === 'H2'} />
        <Card x={160} y={y} lines={[`O₂`, `${fmt(nO2)} mol`]} highlight={limiting === 'O2'} />
        {shown(progress, 2, 3) ? (
          <g>
            <ArrowBetween x1={140} x2={156} y={y + 31} markerId={id} label="+" />
            <ArrowBetween x1={272} x2={286} y={y + 31} markerId={id} label="→" />
          </g>
        ) : null}
        {shown(progress, 3, 3) ? (
          <g>
            <Card x={290} y={y} lines={[`H₂O`, `${fmt(waterMol)} mol`]} />
            <text x="200" y="198" fontSize="12" fill={COLORS.highlight} textAnchor="middle">
              {`Reactivo limitante: ${limiting}`}
            </text>
          </g>
        ) : null}
        <text x="200" y="218" fontSize="12" fill={COLORS.muted} textAnchor="middle">
          2 H₂ + O₂ → 2 H₂O
        </text>
      </CanvasSvg>
    );
  }

  if (kind === 'avogadro') {
    const nMol = num(config.nMol, 1);
    const substance = config.substance ? String(config.substance) : '';
    const y = 70;
    return (
      <CanvasSvg height={240} label="Mol y número de Avogadro">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <Card x={24} y={y} w={130} lines={[`n = ${fmt(nMol)} mol`, ...(substance ? [substance] : [])]} />
        <Card x={196} y={y} w={180} lines={['N_A = 6,022·10²³', 'partículas/mol']} highlight />
        {shown(progress, 2, 3) ? <ArrowBetween x1={158} x2={192} y={y + 31} markerId={id} label="×" /> : null}
        <text x="200" y="190" fontSize="13" fill={COLORS.muted} textAnchor="middle">
          N = n · N_A
        </text>
      </CanvasSvg>
    );
  }

  if (kind === 'dissolution') {
    const solute = config.solute ? String(config.solute) : 'soluto';
    const massG = num(config.massG, 0);
    const molarMass = num(config.molarMass, 1);
    const volumeL = num(config.volumeL, 1);
    const nMol = num(config.nMol, massG / molarMass);
    return (
      <CanvasSvg height={250} label="Disolución y molaridad">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <path d="M 60 70 L 60 190 L 150 190 L 150 70" fill="none" stroke={COLORS.border} strokeWidth="2" />
        <rect x={62} y={112} width={86} height={76} fill={COLORS.accent} fillOpacity="0.25" />
        <text x={105} y={60} fontSize="11" fill={COLORS.muted} textAnchor="middle">
          {`V = ${fmt(volumeL)} L`}
        </text>
        <text x={105} y={156} fontSize="11" fill={COLORS.highlight} textAnchor="middle">
          {solute}
        </text>
        <Card x={190} y={66} w={180} lines={[`m = ${fmt(massG)} g`, `M = ${fmt(molarMass)} g/mol`]} />
        {shown(progress, 1, 1) ? (
          <Card x={190} y={150} w={180} lines={[`n = m/M = ${fmt(nMol)} mol`]} highlight />
        ) : null}
        <text x="200" y="236" fontSize="12" fill={COLORS.muted} textAnchor="middle">
          Molaridad = n / V
        </text>
      </CanvasSvg>
    );
  }

  if (kind === 'stoich_solution') {
    const equation = config.equation ? String(config.equation) : '';
    const molarity = num(config.molarity, 0);
    const volumeMl = num(config.volumeMl, 0);
    const nMol = num(config.nMol, 0);
    const product = config.product ? String(config.product) : 'producto';
    return (
      <CanvasSvg height={260} label="Estequiometría con disolución">
        <defs>
          <ArrowMarker id={id} color={COLORS.muted} />
        </defs>
        <text x="200" y="42" fontSize="14" fill={COLORS.text} textAnchor="middle">
          {equation}
        </text>
        <Card x={24} y={64} w={170} lines={[`V = ${fmt(volumeMl)} mL`, `M = ${fmt(molarity)} mol/L`]} />
        {shown(progress, 1, 1) ? (
          <g>
            <ArrowBetween x1={198} x2={224} y={95} markerId={id} />
            <Card x={228} y={64} w={148} lines={[`n = ${fmt(nMol)} mol`]} highlight />
          </g>
        ) : null}
        {shown(progress, 1, 1) ? (
          <text x="200" y="166" fontSize="13" fill={COLORS.muted} textAnchor="middle">
            {`1 mol HCl → 1 mol ${product}`}
          </text>
        ) : null}
        <text x="200" y="230" fontSize="12" fill={COLORS.highlight} textAnchor="middle">
          m(producto) = n · M
        </text>
      </CanvasSvg>
    );
  }

  return (
    <CanvasSvg height={240} label="Reacción química">
      <text x="200" y="120" fontSize="14" fill={COLORS.muted} textAnchor="middle">
        Reacción no disponible para esta configuración
      </text>
    </CanvasSvg>
  );
}
