import { useMemo } from 'react';
import { ImageOff, MapPin } from 'lucide-react';
import type { RegionData, Structure } from '../types';

interface Figure {
  fig: string;
  url: string;
  count: number;
  regionName: string;
  regionKey: string;
  subtema: string;       // subtema al que pertenece la figura
}

/** Limpia nombres de FIG feos: "FIG.SN_SIN_TITULO" → "Sin título" */
function cleanFig(fig: string): string {
  if (!fig) return '';
  const upper = fig.toUpperCase();
  if (upper.includes('SN_SIN_TITULO') || upper.includes('SIN_TITULO') || upper === 'FIG.SN') return 'Sin título';
  if (upper.includes('SN_')) return fig.replace(/SN_/i, '').replace(/_/g, ' ');
  return fig;
}

interface Props {
  regionData: RegionData;
  activeSubtema: string;
  searchQuery?: string;
  allRegionsCache?: Record<string, RegionData>;
  onSelectFigure: (fig: string, url: string) => void;
  onNavigateRegion?: (sheetName: string) => void;
}

function extractFigures(structures: Structure[], regionName: string, regionKey: string, subtema = ''): Figure[] {
  const map = new Map<string, Figure>();
  for (const s of structures) {
    const fig = String(s.Fig ?? '').trim();
    const url = String(s.IMAGEN ?? '').trim();
    if (!fig || !url) continue;
    if (!map.has(fig)) map.set(fig, { fig, url, count: 0, regionName, regionKey, subtema });
    map.get(fig)!.count++;
  }
  return Array.from(map.values());
}

export function FigureGallery({
  regionData, activeSubtema, searchQuery = '',
  allRegionsCache = {}, onSelectFigure, onNavigateRegion,
}: Props) {

  const figures = useMemo(() => {
    const raw = searchQuery.trim().toLowerCase();
    const qNorm = raw.replace(/\s+/g, '');

    if (!raw) {
      // Sin búsqueda → solo subtema activo de la región actual
      const structs = regionData.structuresBySubtema[activeSubtema] ?? [];
      return extractFigures(structs, regionData.regionName, '', activeSubtema);
    }

    // Con búsqueda → buscar en TODAS las regiones cacheadas
    const results: Figure[] = [];

    const allRegions: { key: string; data: RegionData }[] = [
      { key: '', data: regionData },
      ...Object.entries(allRegionsCache)
        .filter(([, d]) => d.regionName !== regionData.regionName)
        .map(([key, data]) => ({ key, data })),
    ];

    for (const { key, data } of allRegions) {
      for (const [subtema, structs] of Object.entries(data.structuresBySubtema)) {
        const allFigures = extractFigures(structs, data.regionName, key, subtema);

        for (const figure of allFigures) {
          // 1. Por número de figura ("FIG.59", "59")
          const matchFig = figure.fig.toLowerCase().replace(/\s+/g, '').includes(qNorm);
          // 2. Por nombre de subtema ("esofago" → "74. ESOFAGO")
          const matchSubtema = subtema.toLowerCase().includes(raw);
          // 3. Por nombre de estructura dentro de esa figura
          const matchStruct = structs.some(
            s => String(s.Fig ?? '') === figure.fig &&
                 (s.Estructura ?? '').toLowerCase().includes(raw)
          );
          if (matchFig || matchSubtema || matchStruct) results.push(figure);
        }
      }
    }

    return results;
  }, [regionData, activeSubtema, searchQuery, allRegionsCache]);

  const isSearching = searchQuery.trim().length > 0;

  if (figures.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-slate-300 gap-3">
        <ImageOff size={36} className="opacity-30" />
        <p className="text-sm text-slate-400">
          {isSearching ? `"${searchQuery.trim()}" no encontrado` : 'Sin figuras en este subtema'}
        </p>
        {isSearching && Object.keys(allRegionsCache).length === 0 && (
          <p className="text-xs text-slate-300 text-center max-w-xs">
            Cargando otras regiones en background…
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4">
      {isSearching && (
        <p className="text-xs text-slate-400 mb-3">
          {figures.length} resultado{figures.length !== 1 ? 's' : ''} para "{searchQuery.trim()}"
        </p>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
        {figures.map(({ fig, url, count, regionName, regionKey }) => {
          const isOtherRegion = isSearching && regionKey !== '';
          return (
            <button
              key={`${fig}-${regionKey}`}
              onClick={() => {
                if (isOtherRegion && onNavigateRegion) onNavigateRegion(regionKey);
                onSelectFigure(fig, url);
              }}
              className="group text-left border border-slate-200 rounded-xl overflow-hidden
                hover:border-blue-400 hover:shadow-lg transition-all duration-150 bg-white"
            >
              {/* Thumbnail */}
              <div className="bg-slate-100 aspect-[4/3] overflow-hidden flex items-center justify-center">
                <img
                  src={url}
                  alt={fig}
                  loading="lazy"
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-200"
                  onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>

              {/* Info */}
              <div className="px-2.5 py-2 border-t border-slate-100">
                <p className="text-[11px] font-bold text-blue-600 uppercase tracking-wider truncate">
                  {cleanFig(fig)}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {count} estructura{count !== 1 ? 's' : ''}
                </p>
                {/* Badge de región cuando el resultado es de otra región */}
                {isOtherRegion && (
                  <p className="text-[9px] text-orange-500 font-medium mt-1 flex items-center gap-1 truncate">
                    <MapPin size={8} className="shrink-0" />
                    {regionName}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
