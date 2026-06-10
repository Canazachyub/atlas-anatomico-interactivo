import { useState, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { TemaViewer } from './components/TemaViewer';
import { LoadingSpinner } from './components/LoadingSpinner';
import { getHierarchy, getRegionData } from './services/api';
import type { Tema, RegionData } from './types';

export default function App() {
  const [temas,       setTemas]       = useState<Tema[]>([]);
  const [loading,     setLoading]     = useState(true);
  const [error,       setError]       = useState<string | null>(null);
  const [retryCount,  setRetryCount]  = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const [selectedTemaId,   setSelectedTemaId]   = useState<string | null>(null);
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [regionData,       setRegionData]       = useState<RegionData | null>(null);
  const [regionLoading,    setRegionLoading]    = useState(false);

  // Caché global de todas las regiones del tema activo
  const [allRegionsCache, setAllRegionsCache] = useState<Record<string, RegionData>>({});
  const loadingRegions = useRef<Set<string>>(new Set());

  // Cargar jerarquía y auto-seleccionar primer tema
  useEffect(() => {
    setLoading(true);
    setError(null);
    getHierarchy()
      .then(data => {
        setTemas(data);
        if (data.length > 0) {
          const first = data[0];
          setSelectedTemaId(first.id);
          const firstRegion = first.bloques[0]?.regiones[0];
          if (firstRegion) setSelectedRegionId(firstRegion.sheetName);
        }
      })
      .catch(e => setError(e instanceof Error ? e.message : 'Error al cargar'))
      .finally(() => setLoading(false));
  }, [retryCount]);

  // Cargar región activa
  useEffect(() => {
    if (!selectedRegionId) { setRegionData(null); return; }
    // Si ya está en caché, usarla directamente
    if (allRegionsCache[selectedRegionId]) {
      setRegionData(allRegionsCache[selectedRegionId]);
      return;
    }
    setRegionLoading(true);
    setRegionData(null);
    getRegionData(selectedRegionId)
      .then(data => {
        setRegionData(data);
        setAllRegionsCache(prev => ({ ...prev, [selectedRegionId]: data }));
      })
      .catch(e => console.error('Error región:', e))
      .finally(() => setRegionLoading(false));
  }, [selectedRegionId]);

  // Precargar en background todas las regiones del tema activo
  useEffect(() => {
    if (!selectedTemaId) return;
    const tema = temas.find(t => t.id === selectedTemaId);
    if (!tema) return;
    const regions = tema.bloques.flatMap(b => b.regiones);
    regions.forEach(region => {
      const key = region.sheetName;
      if (allRegionsCache[key] || loadingRegions.current.has(key)) return;
      loadingRegions.current.add(key);
      getRegionData(key)
        .then(data => {
          setAllRegionsCache(prev => ({ ...prev, [key]: data }));
        })
        .catch(() => {/* silencioso */})
        .finally(() => loadingRegions.current.delete(key));
    });
  }, [selectedTemaId, temas]);

  const handleTemaChange = (temaId: string) => {
    setSelectedTemaId(temaId);
    setAllRegionsCache({});
    loadingRegions.current.clear();
    const tema = temas.find(t => t.id === temaId);
    const first = tema?.bloques[0]?.regiones[0];
    setSelectedRegionId(first?.sheetName ?? null);
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
        activeTemaName={selectedTemaId ? temas.find(t => t.id === selectedTemaId)?.name : null}
      />

      <main className="flex-1 w-full overflow-hidden">
        {loading && <LoadingSpinner fullscreen />}

        {error && (
          <div className="m-8 p-8 bg-white border border-red-200 rounded-2xl text-center shadow-sm max-w-md mx-auto">
            <div className="text-4xl mb-3">⚠️</div>
            <p className="font-semibold text-slate-700">No se pudo conectar</p>
            <p className="text-sm text-slate-400 mt-1 mb-4">{error}</p>
            <button
              onClick={() => setRetryCount(c => c + 1)}
              className="px-5 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl
                hover:bg-blue-700 active:scale-95 transition-all"
            >
              Reintentar
            </button>
          </div>
        )}

        {!loading && !error && selectedTemaId && (
          <TemaViewer
            temas={temas}
            selectedTemaId={selectedTemaId}
            selectedRegionId={selectedRegionId}
            regionData={regionData}
            loading={regionLoading}
            allRegionsCache={allRegionsCache}
            onTemaChange={handleTemaChange}
            onRegionChange={setSelectedRegionId}
            searchQuery={searchQuery}
          />
        )}
      </main>
    </div>
  );
}
