import { useState, useEffect, useRef, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Menu, BookOpen, ArrowLeft } from 'lucide-react';
import { BloqueList } from './BloqueList';
import { SubtemaTabs } from './SubtemaTabs';
import { StructuresTable } from './StructuresTable';
import { ImageViewer } from './ImageViewer';
import { FigureGallery } from './FigureGallery';
import { LoadingSpinner } from './LoadingSpinner';
import type { Tema, RegionData } from '../types';

interface Props {
  temas: Tema[];
  selectedTemaId: string;
  selectedRegionId: string | null;
  regionData: RegionData | null;
  loading: boolean;
  allRegionsCache?: Record<string, RegionData>;
  onTemaChange: (temaId: string) => void;
  onRegionChange: (sheetName: string) => void;
  searchQuery?: string;
}

type ViewMode = 'gallery' | 'structures';

export function TemaViewer({
  temas, selectedTemaId, selectedRegionId, regionData, loading,
  allRegionsCache = {}, onTemaChange, onRegionChange, searchQuery = '',
}: Props) {
  const [activeSubtema,   setActiveSubtema]   = useState('');
  const [activeImage,     setActiveImage]     = useState('');
  const [activeLabel,     setActiveLabel]     = useState('');
  const [activeFig,       setActiveFig]       = useState('');
  const [activeNum,       setActiveNum]       = useState('');
  const [activeFigFilter, setActiveFigFilter] = useState<string | null>(null);
  const [viewMode,        setViewMode]        = useState<ViewMode>('gallery');
  const [sidebarOpen,     setSidebarOpen]     = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const tema          = temas.find(t => t.id === selectedTemaId);
  const flatRegions   = tema?.bloques.flatMap(b => b.regiones) ?? [];
  const currentIdx    = flatRegions.findIndex(r => r.sheetName === selectedRegionId);
  const currentRegion = flatRegions[currentIdx] ?? null;
  const canPrev       = currentIdx > 0;
  const canNext       = currentIdx < flatRegions.length - 1;

  // Reset al cambiar región
  useEffect(() => {
    if (!regionData) return;
    const first = regionData.subtemas[0] ?? '';
    setActiveSubtema(first);
    setActiveFigFilter(null);
    setViewMode('gallery');
    setActiveImage('');
    setActiveLabel('');
    setActiveFig('');
    setActiveNum('');
  }, [regionData]);

  const handleSubtemaChange = (subtema: string) => {
    setActiveSubtema(subtema);
    setActiveFigFilter(null);
    setViewMode('gallery');
    setActiveImage('');
    setActiveLabel('');
  };

  const handleSelectFigure = (fig: string, url: string) => {
    setActiveFigFilter(fig);
    setActiveImage(url);
    setActiveFig(fig);
    setViewMode('structures');
    // Primer estructura de esa figura
    const structs = (regionData?.structuresBySubtema[activeSubtema] ?? [])
      .filter(s => String(s.Fig ?? '') === fig);
    setActiveLabel(structs[0]?.Estructura ?? '');
    setActiveNum('');
  };

  const handleImageSelect = (url: string, label?: string, fig?: string, num?: string) => {
    setActiveImage(url);
    setActiveLabel(label ?? '');
    setActiveFig(fig ?? '');
    setActiveNum(num ?? '');
  };

  // Estructuras filtradas por figura si estamos en modo visor
  const currentStructures = useMemo(() => {
    const all = regionData?.structuresBySubtema[activeSubtema] ?? [];
    if (!activeFigFilter) return all;
    return all.filter(s => String(s.Fig ?? '') === activeFigFilter);
  }, [regionData, activeSubtema, activeFigFilter]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col bg-white overflow-hidden"
      style={{ height: 'calc(100vh - 64px)' }}
    >

      {/* ══════════════════════════════════════════════════════════
          BARRA DE NAVEGACIÓN
          ══════════════════════════════════════════════════════════ */}
      <div className="bg-gradient-to-r from-[#0f2044] to-[#1a3a8a] text-white shrink-0">
        <div className="flex items-center gap-2 px-3 py-2.5">

          {/* Toggle sidebar */}
          <button onClick={() => setSidebarOpen(o => !o)}
            title={sidebarOpen ? 'Ocultar panel' : 'Mostrar panel'}
            className="p-1.5 rounded-lg hover:bg-white/15 transition-colors shrink-0">
            <Menu size={15} />
          </button>

          {/* Breadcrumb */}
          <div className="min-w-0 shrink-0">
            <p className="text-[10px] text-blue-300/70 leading-none truncate">
              {tema?.name}
            </p>
            <p className="text-sm font-bold leading-tight truncate mt-0.5">
              {currentRegion?.name ?? '—'}
            </p>
          </div>

          {/* ── Tabs de TEMA ── */}
          <div className="flex-1 flex items-center gap-1 overflow-x-auto scrollbar-hide px-3">
            {temas.map(t => (
              <button
                key={t.id}
                onClick={() => onTemaChange(t.id)}
                className={`shrink-0 px-3 py-1 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  t.id === selectedTemaId
                    ? 'bg-white/25 text-white'
                    : 'text-blue-200/60 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          {/* ── Navegación de REGIÓN ── */}
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => canPrev && onRegionChange(flatRegions[currentIdx - 1].sheetName)}
              disabled={!canPrev} title="Región anterior"
              className="p-1.5 rounded-lg hover:bg-white/15 disabled:opacity-25 disabled:cursor-not-allowed transition-colors">
              <ChevronLeft size={15} />
            </button>
            <span className="text-xs text-blue-200 tabular-nums w-12 text-center">
              {currentIdx >= 0 ? `${currentIdx + 1} / ${flatRegions.length}` : '—'}
            </span>
            <button onClick={() => canNext && onRegionChange(flatRegions[currentIdx + 1].sheetName)}
              disabled={!canNext} title="Región siguiente"
              className="p-1.5 rounded-lg hover:bg-white/15 disabled:opacity-25 disabled:cursor-not-allowed transition-colors">
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════════
          SUBTEMA TABS
          ══════════════════════════════════════════════════════════ */}
      {regionData && (
        <SubtemaTabs
          subtemas={regionData.subtemas}
          activeSubtema={activeSubtema}
          onSubtemaChange={handleSubtemaChange}
        />
      )}

      {/* ══════════════════════════════════════════════════════════
          CUERPO
          ══════════════════════════════════════════════════════════ */}
      <div className="flex flex-1 min-h-0">

        {/* Sidebar */}
        {tema && (
          <div className={`shrink-0 border-r border-slate-100 transition-all duration-200 overflow-hidden ${
            sidebarOpen ? 'w-44' : 'w-0'
          }`}>
            <BloqueList
              tema={tema}
              selectedRegionId={selectedRegionId}
              onSelectRegion={onRegionChange}
            />
          </div>
        )}

        {/* Panel principal */}
        <div className="flex-1 flex flex-col min-w-0 min-h-0">

          {/* Sin región seleccionada */}
          {!selectedRegionId && !loading && (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-300 gap-3">
              <BookOpen size={36} className="opacity-20" />
              <p className="text-sm text-slate-400">Selecciona una región del panel izquierdo</p>
            </div>
          )}

          {loading && <LoadingSpinner />}

          {/* ── GALERÍA de figuras ── */}
          {!loading && regionData && viewMode === 'gallery' && (
            <FigureGallery
              regionData={regionData}
              activeSubtema={activeSubtema}
              searchQuery={searchQuery}
              allRegionsCache={allRegionsCache}
              onSelectFigure={handleSelectFigure}
              onNavigateRegion={onRegionChange}
            />
          )}

          {/* ── VISOR de estructuras ── */}
          {!loading && regionData && viewMode === 'structures' && (
            <div className="flex flex-1 min-h-0">

              {/* Tabla */}
              <div className="w-[220px] shrink-0 border-r border-slate-100 flex flex-col min-h-0 overflow-hidden">
                {/* Botón volver a galería */}
                <button
                  onClick={() => { setViewMode('gallery'); setActiveFigFilter(null); }}
                  className="flex items-center gap-2 px-3 py-2 text-xs text-blue-600
                    hover:bg-blue-50 border-b border-slate-100 transition-colors shrink-0"
                >
                  <ArrowLeft size={12} />
                  Ver todas las figuras
                </button>
                <StructuresTable
                  structures={currentStructures}
                  activeImageUrl={activeImage}
                  onImageSelect={(url, label, fig, num) => handleImageSelect(url, label, fig, num)}
                />
              </div>

              {/* Imagen + tarjeta info */}
              <div className="flex-1 min-w-0 min-h-0 flex flex-col">
                <div className="flex-1 min-h-0">
                  <ImageViewer imageUrl={activeImage} structureLabel={activeLabel} />
                </div>

                {activeLabel && (
                  <div className="shrink-0 border-t border-slate-100 bg-slate-50/80
                    px-4 py-2 flex items-center gap-3 min-w-0">
                    {activeFig && (
                      <span className="text-[10px] font-bold text-blue-500 font-mono shrink-0 uppercase tracking-wider">
                        {activeFig}
                      </span>
                    )}
                    {activeNum && (
                      <span className="text-[11px] font-mono text-slate-400 shrink-0">{activeNum}</span>
                    )}
                    <span className="text-[13px] text-slate-700 font-medium truncate flex-1">
                      {activeLabel}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
