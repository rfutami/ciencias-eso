'use client';

import type { ComponentType } from 'react';
import type { ExerciseInstance, VisualSpecType } from '@/types/exercise';
import FunctionPlot from './visuals/FunctionPlot';
import GeometryTriangle from './visuals/GeometryTriangle';
import TrigCircle from './visuals/TrigCircle';
import VectorPlane from './visuals/VectorPlane';
import FractionBars from './visuals/FractionBars';
import AlgebraArea from './visuals/AlgebraArea';
import FreeBodyDiagram from './visuals/FreeBodyDiagram';
import KinematicsSim from './visuals/KinematicsSim';
import ChemistryReaction from './visuals/ChemistryReaction';
import ChemistryStructure from './visuals/ChemistryStructure';
import EnergyBars from './visuals/EnergyBars';
import DivisibilityVisual from './visuals/DivisibilityVisual';
import AtomVisual from './visuals/AtomVisual';
import StatisticsVisual from './visuals/StatisticsVisual';
import { CanvasSvg, COLORS, type VisualProps } from './visuals/helpers';

const REGISTRY: Record<VisualSpecType, ComponentType<VisualProps>> = {
  function_plot: FunctionPlot,
  geometry_triangle: GeometryTriangle,
  trig_circle: TrigCircle,
  vector_plane: VectorPlane,
  fraction_bars: FractionBars,
  algebra_area: AlgebraArea,
  free_body_diagram: FreeBodyDiagram,
  kinematics_sim: KinematicsSim,
  chemistry_reaction: ChemistryReaction,
  chemistry_structure: ChemistryStructure,
  energy_bars: EnergyBars,
  divisibility: DivisibilityVisual,
  atom: AtomVisual,
  statistics: StatisticsVisual,
};

export interface VisualCanvasProps {
  visualSpec: ExerciseInstance['visualSpec'];
  stepIndex: number;
  totalSteps: number;
}

export default function VisualCanvas({ visualSpec, stepIndex, totalSteps }: VisualCanvasProps) {
  const progress = totalSteps > 1 ? stepIndex / (totalSteps - 1) : 1;
  const Renderer = REGISTRY[visualSpec.type];
  return (
    <div className="overflow-hidden rounded-[2rem] border-2 border-purple-100 bg-white p-2 shadow-[0_14px_34px_-18px_rgba(167,139,250,0.55)]">
      {Renderer ? (
        <Renderer config={visualSpec.config} progress={progress} />
      ) : (
        <CanvasSvg label="Visual">
          <text x="200" y="150" fontSize="14" fill={COLORS.muted} textAnchor="middle">
            Visual no disponible
          </text>
        </CanvasSvg>
      )}
    </div>
  );
}
