import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { Tema } from '../types';

/** Capitaliza correctamente: "PAREDES DEL ABDOMEN" → "Paredes del abdomen" */
function toTitleCase(s: string): string {
  if (!s) return s;
  // Si es todo mayúsculas (excepto artículos), convertir a title case
  const words = s.split(' ');
  const allCaps = words.every(w => w === w.toUpperCase());
  if (!allCaps) return s; // ya tiene capitalización mixta, dejar como está
  const minor = new Set(['del', 'de', 'la', 'las', 'los', 'el', 'y', 'en', 'a']);
  return words.map((w, i) => {
    const low = w.toLowerCase();
    return i === 0 || !minor.has(low) ? low.charAt(0).toUpperCase() + low.slice(1) : low;
  }).join(' ');
}

interface Props {
  tema: Tema;
  selectedRegionId: string | null;
  onSelectRegion: (sheetName: string) => void;
  searchQuery?: string;
}

export function BloqueList({ tema, selectedRegionId, onSelectRegion, searchQuery = '' }: Props) {
  const [expanded, setExpanded] = useState<Set<string>>(
    new Set(tema.bloques.map(b => b.id))
  );

  const toggle = (id: string) =>
    setExpanded(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const ocultarCabecera = (bloque: { id: string; name: string; regiones: { name: string }[] }) => {
    // Ocultar si el bloque == tema (redundante)
    if (bloque.id.trim().toUpperCase() === tema.id.trim().toUpperCase()) return true;
    // Ocultar si el bloque tiene una sola región con el mismo nombre (repetición inútil)
    if (bloque.regiones.length === 1 &&
        bloque.regiones[0].name.trim().toUpperCase() === bloque.name.trim().toUpperCase()) return true;
    return false;
  };

  const q = searchQuery.trim().toLowerCase();
  const bloquesFiltrados = tema.bloques.map(b => ({
    ...b,
    regiones: q ? b.regiones.filter(r => r.name.toLowerCase().includes(q)) : b.regiones,
  })).filter(b => b.regiones.length > 0);

  const totalRegiones = tema.bloques.reduce((acc, b) => acc + b.regiones.length, 0);

  return (
    <div className="h-full flex flex-col bg-slate-900 dark-scroll overflow-y-auto select-none">

      {/* Encabezado */}
      <div className="px-3 py-2.5 border-b border-white/8 shrink-0">
        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Regiones</p>
        <p className="text-[11px] text-slate-400 mt-0.5">{totalRegiones} en total</p>
      </div>

      <div className="flex-1">
        {bloquesFiltrados.map(bloque => {
          const isOpen   = expanded.has(bloque.id);
          const hideHead = ocultarCabecera(bloque);

          return (
            <div key={bloque.id}>

              {/* Cabecera de bloque */}
              {!hideHead && (
                <button
                  onClick={() => toggle(bloque.id)}
                  title={bloque.name}
                  className="w-full flex items-center justify-between px-3 py-2 bg-white/[0.04]
                    hover:bg-white/[0.07] border-b border-white/[0.04] transition-colors"
                >
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider truncate text-left">
                    {bloque.name}
                  </span>
                  <div className="flex items-center gap-1 shrink-0 ml-1.5">
                    <span className="text-[9px] text-slate-600 font-bold">{bloque.regiones.length}</span>
                    {isOpen
                      ? <ChevronDown size={11} className="text-slate-600" />
                      : <ChevronRight size={11} className="text-slate-600" />
                    }
                  </div>
                </button>
              )}

              {/* Regiones */}
              {(isOpen || hideHead) && (
                <div>
                  {bloque.regiones.map(region => {
                    const isActive = selectedRegionId === region.sheetName;
                    return (
                      <button
                        key={region.id}
                        onClick={() => onSelectRegion(region.sheetName)}
                        title={region.name}
                        className={`
                          w-full text-left flex items-center gap-2
                          px-3 py-2 text-[11px] border-b border-white/[0.03]
                          transition-colors duration-100
                          ${isActive
                            ? 'bg-blue-600 text-white font-semibold'
                            : 'text-slate-500 hover:text-slate-200 hover:bg-white/[0.06]'
                          }
                          ${hideHead ? 'pl-3' : 'pl-5'}
                        `}
                      >
                        <span className={`w-1 h-1 rounded-full shrink-0 ${isActive ? 'bg-white' : 'bg-slate-700'}`} />
                        <span className="truncate">{toTitleCase(region.name)}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
