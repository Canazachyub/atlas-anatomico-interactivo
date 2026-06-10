import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Theme } from '../types';

interface Props {
  themes: Theme[];
  currentIndex: number;
  onThemeChange: (id: string) => void;
}

export function ThemeNavigation({ themes, currentIndex, onThemeChange }: Props) {
  const canPrev = currentIndex > 0;
  const canNext = currentIndex >= 0 && currentIndex < themes.length - 1;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-[#f0f6ff] border-b border-[#d0e0ff]">
      <div className="w-full sm:w-auto">
        <select
          className="w-full sm:min-w-[220px] px-3 py-2 rounded border border-gray-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#4285f4]"
          value={currentIndex >= 0 ? themes[currentIndex]?.id : ''}
          onChange={e => e.target.value && onThemeChange(e.target.value)}
        >
          <option value="">Seleccionar tema...</option>
          {themes.map(t => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2 w-full sm:w-auto">
        <button
          onClick={() => canPrev && onThemeChange(themes[currentIndex - 1].id)}
          disabled={!canPrev}
          className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 bg-[#4285f4] text-white text-sm rounded hover:bg-[#3367d6] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          <ChevronLeft size={16} /> Tema anterior
        </button>
        <button
          onClick={() => canNext && onThemeChange(themes[currentIndex + 1].id)}
          disabled={!canNext}
          className="flex-1 sm:flex-none flex items-center justify-center gap-1.5 px-3 py-2 bg-[#4285f4] text-white text-sm rounded hover:bg-[#3367d6] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Tema siguiente <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
