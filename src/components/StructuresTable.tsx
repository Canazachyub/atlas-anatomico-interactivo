import { Fragment, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import type { Structure } from '../types';
import { getNumero } from '../types';

interface TableProps {
  structures: Structure[];
  activeImageUrl?: string;
  onImageSelect: (url: string, label?: string, numero?: string, fig?: string) => void;
}

interface RowProps {
  structure: Structure;
  index: number;
  revealed: boolean;
  isActive: boolean;
  onToggleReveal: (i: number) => void;
  onRowClick: () => void;
}

function StructureRow({ structure, index, revealed, isActive, onToggleReveal, onRowClick }: RowProps) {
  const numero = getNumero(structure);
  const nombre = structure.Estructura || '—';

  return (
    <tr
      onClick={onRowClick}
      className={`cursor-pointer border-b border-slate-100/80 transition-colors duration-100 ${
        isActive ? 'bg-blue-50' : 'hover:bg-slate-50/70'
      }`}
    >
      <td className="pl-3 pr-1 py-2 text-center text-[11px] font-mono text-slate-400 w-9 shrink-0 select-none">
        {numero}
      </td>
      <td className="px-2 py-2 pr-3">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={e => { e.stopPropagation(); onToggleReveal(index); }}
            className={`shrink-0 transition-colors ${
              revealed ? 'text-blue-500 hover:text-blue-700' : 'text-slate-300 hover:text-slate-500'
            }`}
            title={revealed ? 'Ocultar' : 'Revelar nombre'}
          >
            {revealed ? <Eye size={13} /> : <EyeOff size={13} />}
          </button>
          {revealed
            ? <span className="text-[13px] text-slate-800 leading-snug">{nombre}</span>
            : <span className="text-[12px] text-slate-300 italic select-none">— oculto —</span>
          }
        </div>
      </td>
    </tr>
  );
}

function cleanFig(fig: string): string {
  const u = fig.toUpperCase();
  if (u.includes('SN_SIN_TITULO') || u.includes('SIN_TITULO') || u === 'FIG.SN') return 'Sin título';
  if (u.includes('SN_')) return fig.replace(/SN_/i, '').replace(/_/g, ' ');
  return fig;
}

function FigSeparator({ fig }: { fig: string }) {
  return (
    <tr className="select-none">
      <td colSpan={2} className="px-3 pt-3 pb-1">
        <span className="text-[10px] font-bold text-blue-600/70 uppercase tracking-widest">
          {cleanFig(fig)}
        </span>
      </td>
    </tr>
  );
}

export function StructuresTable({ structures, activeImageUrl, onImageSelect }: TableProps) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set());

  const toggle    = (i: number) =>
    setRevealed(prev => { const n = new Set(prev); n.has(i) ? n.delete(i) : n.add(i); return n; });
  const revealAll = () => setRevealed(new Set(structures.map((_, i) => i)));
  const hideAll   = () => setRevealed(new Set());
  const allRevealed = structures.length > 0 && revealed.size === structures.length;

  // Agrupar por Fig para separadores
  const groups = (() => {
    const result: { fig: string; rows: { s: Structure; i: number }[] }[] = [];
    let lastFig = '__';
    for (let i = 0; i < structures.length; i++) {
      const s = structures[i];
      const fig = String(s.Fig ?? '');
      if (fig !== lastFig) { result.push({ fig, rows: [] }); lastFig = fig; }
      result[result.length - 1].rows.push({ s, i });
    }
    return result;
  })();

  if (structures.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-slate-300 gap-2">
        <span className="text-xs">Sin estructuras</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">

      {/* ── Cabecera con contador + revelar todo ── */}
      <div className="sticky top-0 z-10 bg-white border-b border-slate-100 px-3 py-2
        flex items-center justify-between">
        <span className="text-[10px] text-slate-400">
          {structures.length} estructura{structures.length !== 1 ? 's' : ''}
          {revealed.size > 0 && ` · ${revealed.size} reveladas`}
        </span>
        <button
          onClick={allRevealed ? hideAll : revealAll}
          title={allRevealed ? 'Ocultar todo' : 'Revelar todo'}
          className={`p-1.5 rounded-lg transition-colors ${
            allRevealed ? 'text-slate-400 hover:bg-slate-100' : 'text-blue-500 hover:bg-blue-50'
          }`}
        >
          {allRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>

      {/* ── Tabla ── */}
      <div className="overflow-y-auto flex-1">
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10">
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-3 py-2 text-center text-[10px] font-semibold text-slate-400 uppercase tracking-wider w-9">N°</th>
              <th className="px-3 py-2 text-left   text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Estructura</th>
            </tr>
          </thead>
          <tbody>
            {groups.map((group, gi) => (
              <Fragment key={`g${gi}`}>
                {group.fig && <FigSeparator fig={group.fig} />}
                {group.rows.map(({ s, i }) => (
                  <StructureRow
                    key={i}
                    structure={s}
                    index={i}
                    revealed={revealed.has(i)}
                    isActive={!!activeImageUrl && s.IMAGEN === activeImageUrl}
                    onToggleReveal={toggle}
                    onRowClick={() => {
                      if (s.IMAGEN) onImageSelect(s.IMAGEN, s.Estructura, String(s.Fig ?? ''), getNumero(s));
                    }}
                  />
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
