'use client';

import { useRef } from 'react';
import type { StepInputType } from '@/types/exercise';

export interface MathInputBarProps {
  value: string;
  onChange: (v: string) => void;
  onEnter?: () => void;
  inputType?: StepInputType;
  unit?: string;
  unitOptions?: string[];
  unitValue?: string;
  onUnitChange?: (u: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const QUICK_BUTTONS: { label: string; insert: string }[] = [
  { label: 'a/b', insert: '/' },
  { label: '√x', insert: '√(' },
  { label: 'x²', insert: '^2' },
  { label: 'π', insert: 'π' },
  { label: '±', insert: '±' },
  { label: '∞', insert: '∞' },
];

export default function MathInputBar({
  value,
  onChange,
  onEnter,
  inputType,
  unit,
  unitOptions,
  unitValue,
  onUnitChange,
  placeholder,
  disabled = false,
}: MathInputBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const insertAtCursor = (text: string) => {
    const el = inputRef.current;
    if (!el) {
      onChange(value + text);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + text + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + text.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const isUnitStep = inputType === 'value_with_unit';
  const hasUnitOptions = isUnitStep && Array.isArray(unitOptions) && unitOptions.length > 0;
  const hasFixedUnit = isUnitStep && !hasUnitOptions && Boolean(unit);
  const hasFreeUnitInput = isUnitStep && !hasUnitOptions && !hasFixedUnit;

  return (
    <div className="space-y-2">
      <div className="flex items-stretch gap-2">
        <input
          ref={inputRef}
          type="text"
          inputMode="text"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              onEnter?.();
            }
          }}
          placeholder={placeholder ?? 'Escribe tu respuesta…'}
          className="w-full rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 disabled:opacity-50"
        />
        {hasUnitOptions ? (
          <select
            value={unitValue ?? unitOptions?.[0] ?? ''}
            disabled={disabled}
            onChange={(e) => onUnitChange?.(e.target.value)}
            className="rounded-lg bg-slate-900 border border-slate-700 px-2 py-2 text-slate-100 focus:outline-none focus:border-sky-500"
            aria-label="Unidad"
          >
            {unitOptions?.map((u) => (
              <option key={u} value={u}>
                {u}
              </option>
            ))}
          </select>
        ) : null}
        {hasFixedUnit ? (
          <span className="self-center px-2 py-2 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 text-sm whitespace-nowrap">
            {unit}
          </span>
        ) : null}
        {hasFreeUnitInput ? (
          <input
            type="text"
            value={unitValue ?? ''}
            disabled={disabled}
            onChange={(e) => onUnitChange?.(e.target.value)}
            placeholder="Unidad"
            aria-label="Unidad"
            className="w-24 rounded-lg bg-slate-900 border border-slate-700 px-2 py-2 text-slate-100 focus:outline-none focus:border-sky-500"
          />
        ) : null}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {QUICK_BUTTONS.map((b) => (
          <button
            key={b.label}
            type="button"
            disabled={disabled}
            onClick={() => insertAtCursor(b.insert)}
            className="rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 py-1 text-xs font-mono text-slate-300 disabled:opacity-50"
          >
            {b.label}
          </button>
        ))}
      </div>
    </div>
  );
}
