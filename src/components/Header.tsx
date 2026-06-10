import { Search, X, BookOpen } from 'lucide-react';

interface Props {
  searchQuery: string;
  onSearch: (q: string) => void;
  activeTemaName?: string | null;
}

export function Header({ searchQuery, onSearch, activeTemaName }: Props) {
  const placeholder = activeTemaName
    ? `Buscar figura o estructura en ${activeTemaName}...`
    : 'Buscar tema anatómico...';
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-[#0f2044] via-[#1a3a8a] to-[#1d4ed8] text-white shadow-xl">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-4">

        {/* Logo + título */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="w-9 h-9 bg-white/15 rounded-xl flex items-center justify-center border border-white/20">
            <BookOpen size={18} className="text-blue-100" />
          </div>
          <div className="hidden sm:block">
            <h1 className="text-base md:text-lg font-bold tracking-tight leading-tight">
              Atlas Anatómico Interactivo
            </h1>
            <p className="text-blue-300 text-[11px] leading-none mt-0.5">
              Explorador de estructuras
            </p>
          </div>
          <h1 className="sm:hidden text-base font-bold">Atlas Anatómico</h1>
        </div>

        {/* Buscador global */}
        <div className="flex-1 max-w-lg mx-auto">
          <div className="relative">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearch(e.target.value)}
              placeholder={placeholder}
              className="
                w-full pl-9 pr-9 py-2 text-sm rounded-xl
                bg-white/10 border border-white/20 text-white
                placeholder:text-blue-300
                focus:outline-none focus:bg-white/20 focus:border-white/40
                transition-all duration-200
              "
            />
            {searchQuery && (
              <button
                onClick={() => onSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-blue-300 hover:text-white transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
