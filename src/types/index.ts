// ─── Jerarquía principal ────────────────────────────────────────────────────

export interface Tema {
  id: string;
  name: string;
  bloques: Bloque[];
}

export interface Bloque {
  id: string;
  name: string;
  regiones: Region[];
}

export interface Region {
  id: string;
  name: string;
  sheetName: string;
}

export interface RegionData {
  regionName: string;
  subtemas: string[];
  structuresBySubtema: Record<string, Structure[]>;
  error?: string;
}

// ─── Estructura anatómica ────────────────────────────────────────────────────

export interface Structure {
  Número?: string | number;
  'Número '?: string | number;
  Numero?: string | number;
  Estructura?: string;
  Subtema?: string;
  IMAGEN?: string;
  Fig?: string;          // "FIG.57", "FIG.883" — figura a la que pertenece la estructura
  [key: string]: unknown;
}

export function getNumero(s: Structure): string {
  if (s['Número'] != null) return String(s['Número']);
  if (s['Número '] != null) return String(s['Número ']);
  if (s['Numero'] != null) return String(s['Numero']);
  const entry = Object.entries(s).find(
    ([k]) => k.toLowerCase().includes('número') || k.toLowerCase().includes('numero')
  );
  return entry ? String(entry[1]) : '';
}

// ─── Legacy aliases (backward compat) ───────────────────────────────────────

export type Theme = { id: string; name: string };

export interface ThemeData {
  themeName: string;
  subtemas: string[];
  structuresBySubtema: Record<string, Structure[]>;
  error?: string;
}
