import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { SubtemaTabs } from './SubtemaTabs';
import { ThemeNavigation } from './ThemeNavigation';
import { StructuresTable } from './StructuresTable';
import { ImageViewer } from './ImageViewer';
import { LoadingSpinner } from './LoadingSpinner';
import type { Theme, ThemeData } from '../types';

interface Props {
  themes: Theme[];
  selectedThemeId: string;
  themeData: ThemeData | null;
  loading: boolean;
  onClose: () => void;
  onThemeChange: (id: string) => void;
}

export function ThemeViewer({ themes, selectedThemeId, themeData, loading, onClose, onThemeChange }: Props) {
  const [activeSubtema, setActiveSubtema] = useState('');
  const [activeImage, setActiveImage] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Al cargar nuevos datos de tema, activar el primer subtema
  useEffect(() => {
    if (!themeData) return;
    if (themeData.subtemas.length > 0) {
      const first = themeData.subtemas[0];
      setActiveSubtema(first);
      const firstImg = themeData.structuresBySubtema[first]?.[0]?.IMAGEN;
      setActiveImage(firstImg || '');
    } else {
      setActiveSubtema('');
      setActiveImage('');
    }
  }, [themeData]);

  // Scroll suave al abrir un tema
  useEffect(() => {
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [selectedThemeId]);

  const handleSubtemaChange = (subtema: string) => {
    setActiveSubtema(subtema);
    const firstImg = themeData?.structuresBySubtema[subtema]?.[0]?.IMAGEN;
    setActiveImage(firstImg || '');
  };

  const currentThemeIndex = themes.findIndex(t => t.id === selectedThemeId);
  const currentStructures = themeData?.structuresBySubtema[activeSubtema] ?? [];

  return (
    <div
      ref={containerRef}
      className="mt-6 bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100"
    >
      {/* Cabecera del tema */}
      <div className="bg-[#4285f4] text-white px-5 py-4 flex justify-between items-center">
        <h2 className="text-lg md:text-xl font-semibold">
          {themeData ? `Tema: ${themeData.themeName}` : 'Cargando tema...'}
        </h2>
        <button
          onClick={onClose}
          className="p-2 rounded-full hover:bg-white/20 transition-colors"
          aria-label="Cerrar tema"
        >
          <X size={20} />
        </button>
      </div>

      {/* Navegación entre temas */}
      <ThemeNavigation
        themes={themes}
        currentIndex={currentThemeIndex}
        onThemeChange={onThemeChange}
      />

      {/* Estado de carga */}
      {loading && <LoadingSpinner />}

      {/* Contenido del tema */}
      {!loading && themeData && (
        <>
          {/* Pestañas de subtemas */}
          <SubtemaTabs
            subtemas={themeData.subtemas}
            activeSubtema={activeSubtema}
            onSubtemaChange={handleSubtemaChange}
          />

          {/* Layout principal: tabla izquierda + imagen derecha */}
          <div className="flex flex-col md:flex-row" style={{ minHeight: '500px' }}>
            <div
              className="md:flex-[2] overflow-y-auto border-r border-gray-100"
              style={{ maxHeight: '500px' }}
            >
              <StructuresTable
                structures={currentStructures}
                onImageSelect={setActiveImage}
              />
            </div>

            <div className="md:flex-[3] relative">
              <ImageViewer imageUrl={activeImage} />
            </div>
          </div>
        </>
      )}

      {/* Sin datos */}
      {!loading && !themeData && (
        <div className="p-10 text-center text-gray-400">
          No se pudieron cargar los datos de este tema.
        </div>
      )}
    </div>
  );
}
