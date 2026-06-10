import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  subtemas: string[];
  activeSubtema: string;
  onSubtemaChange: (subtema: string) => void;
}

function formatSubtema(s: string): string {
  const clean = s.replace(/\.png$/i, '').replace(/\.jpg$/i, '').replace(/\.jpeg$/i, '').trim();
  const match = clean.match(/^(\d+)\s*FIG$/i);
  if (match) return 'Fig. ' + match[1];
  return clean;
}

export function SubtemaTabs({ subtemas, activeSubtema, onSubtemaChange }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  if (subtemas.length === 0) return null;

  const scroll = (dir: number) => {
    scrollRef.current?.scrollBy({ left: dir * 200, behavior: 'smooth' });
  };

  return (
    <div className="bg-white border-b border-slate-200 flex items-center shrink-0">
      {/* Scroll left */}
      {subtemas.length > 3 && (
        <button
          onClick={() => scroll(-1)}
          className="shrink-0 px-2 h-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors border-r border-slate-200"
        >
          <ChevronLeft size={15} />
        </button>
      )}

      {/* Tabs */}
      <div
        ref={scrollRef}
        className="flex items-end gap-1 px-3 py-2 overflow-x-auto scrollbar-hide flex-1"
      >
        {subtemas.map(subtema => {
          const isActive = activeSubtema === subtema;
          return (
            <button
              key={subtema}
              onClick={() => onSubtemaChange(subtema)}
              title={subtema}
              className={`
                shrink-0 px-3 py-1.5 text-xs font-medium rounded-lg
                transition-all duration-150 whitespace-nowrap
                ${isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100'
                }
              `}
            >
              {formatSubtema(subtema)}
            </button>
          );
        })}
      </div>

      {/* Scroll right */}
      {subtemas.length > 3 && (
        <button
          onClick={() => scroll(1)}
          className="shrink-0 px-2 h-full text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors border-l border-slate-200"
        >
          <ChevronRight size={15} />
        </button>
      )}
    </div>
  );
}
