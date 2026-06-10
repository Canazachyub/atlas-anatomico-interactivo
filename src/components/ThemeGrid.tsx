import { ThemeCard } from './ThemeCard';
import type { Tema } from '../types';

interface Props {
  themes: Tema[];
  onSelectTheme: (id: string) => void;
}

export function ThemeGrid({ themes, onSelectTheme }: Props) {
  if (themes.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        No se encontraron temas. Configura el INDICE en tu hoja de cálculo.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
      {themes.map(theme => (
        <ThemeCard
          key={theme.id}
          theme={theme}
          onClick={() => onSelectTheme(theme.id)}
        />
      ))}
    </div>
  );
}
