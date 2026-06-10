import type { Tema, RegionData, Theme, ThemeData } from '../types';

// ─── Jerarquía mock ──────────────────────────────────────────────────────────

export const MOCK_HIERARCHY: Tema[] = [
  {
    id: 'TÓRAX',
    name: 'TÓRAX',
    bloques: [
      {
        id: 'Paredes del Tórax',
        name: 'Paredes del Tórax',
        regiones: [
          { id: 'Region esternal', name: 'Region esternal', sheetName: 'Region esternal' },
          { id: 'Region costal', name: 'Region costal', sheetName: 'Region costal' },
          { id: 'region mamaria', name: 'Region mamaria', sheetName: 'region mamaria' },
          { id: 'Region diafragmatica', name: 'Region diafragmatica', sheetName: 'Region diafragmatica' },
        ],
      },
    ],
  },
  {
    id: 'MIEMBRO SUPERIOR',
    name: 'MIEMBRO SUPERIOR',
    bloques: [
      {
        id: 'Hombro y Brazo',
        name: 'Hombro y Brazo',
        regiones: [
          { id: 'Region deltoidea', name: 'Region deltoidea', sheetName: 'Region deltoidea' },
          { id: 'Region braquial anterior', name: 'Region braquial anterior', sheetName: 'Region braquial anterior' },
          { id: 'Region braquial posterior', name: 'Region braquial posterior', sheetName: 'Region braquial posterior' },
        ],
      },
      {
        id: 'Antebrazo y Mano',
        name: 'Antebrazo y Mano',
        regiones: [
          { id: 'Region antebraquial anterior', name: 'Region antebraquial anterior', sheetName: 'Region antebraquial anterior' },
          { id: 'Region palmar', name: 'Region palmar', sheetName: 'Region palmar' },
        ],
      },
    ],
  },
  {
    id: 'ABDOMEN',
    name: 'ABDOMEN',
    bloques: [
      {
        id: 'Paredes del Abdomen',
        name: 'Paredes del Abdomen',
        regiones: [
          { id: 'Region anterolateral', name: 'Region anterolateral', sheetName: 'Region anterolateral' },
          { id: 'Region posterior', name: 'Region posterior', sheetName: 'Region posterior' },
        ],
      },
      {
        id: 'Órganos',
        name: 'Órganos',
        regiones: [
          { id: 'Peritoneo', name: 'Peritoneo', sheetName: 'Peritoneo' },
          { id: 'Estomago', name: 'Estómago', sheetName: 'Estomago' },
          { id: 'Higado', name: 'Hígado', sheetName: 'Higado' },
        ],
      },
    ],
  },
  {
    id: 'PELVIS',
    name: 'PELVIS',
    bloques: [
      {
        id: 'Pelvis',
        name: 'Pelvis',
        regiones: [
          { id: 'Region glutea', name: 'Region glútea', sheetName: 'Region glutea' },
          { id: 'Perineo', name: 'Periné', sheetName: 'Perineo' },
        ],
      },
    ],
  },
  {
    id: 'MIEMBRO INFERIOR',
    name: 'MIEMBRO INFERIOR',
    bloques: [
      {
        id: 'Muslo y Pierna',
        name: 'Muslo y Pierna',
        regiones: [
          { id: 'Region femoral anterior', name: 'Region femoral anterior', sheetName: 'Region femoral anterior' },
          { id: 'Region femoral posterior', name: 'Region femoral posterior', sheetName: 'Region femoral posterior' },
          { id: 'Region crural anterior', name: 'Region crural anterior', sheetName: 'Region crural anterior' },
        ],
      },
      {
        id: 'Pie',
        name: 'Pie',
        regiones: [
          { id: 'Region plantar', name: 'Region plantar', sheetName: 'Region plantar' },
          { id: 'Region dorsal del pie', name: 'Region dorsal del pie', sheetName: 'Region dorsal del pie' },
        ],
      },
    ],
  },
];

// ─── Datos mock por región ───────────────────────────────────────────────────

const img = (color: string, text: string) =>
  `https://placehold.co/800x600/${color}/ffffff?text=${encodeURIComponent(text)}`;

const MOCK_REGION_DATA: Record<string, RegionData> = {
  'Region esternal': {
    regionName: 'Region esternal',
    subtemas: ['551 FIG', '552 FIG', '553 FIG', '554 FIG'],
    structuresBySubtema: {
      '551 FIG': [
        { Número: 1, Estructura: 'Primera costilla (costilla esternal)', Subtema: '551 FIG', IMAGEN: img('4285f4', '551 FIG') },
        { Número: 2, Estructura: 'Segunda costilla (costilla esternal)', Subtema: '551 FIG', IMAGEN: img('4285f4', '551 FIG') },
        { Número: 3, Estructura: 'Tercera costilla (costilla esternal)', Subtema: '551 FIG', IMAGEN: img('4285f4', '551 FIG') },
        { Número: 13, Estructura: 'Mango del esternón', Subtema: '551 FIG', IMAGEN: img('4285f4', '551 FIG') },
        { Número: 14, Estructura: 'Cuerpo del esternón', Subtema: '551 FIG', IMAGEN: img('4285f4', '551 FIG') },
        { Número: 15, Estructura: 'Apéndice xifoides', Subtema: '551 FIG', IMAGEN: img('4285f4', '551 FIG') },
      ],
      '552 FIG': [
        { Número: 1, Estructura: 'Primera vértebra dorsal', Subtema: '552 FIG', IMAGEN: img('3367d6', '552 FIG') },
        { Número: 3, Estructura: 'Apófisis espinosa de las vértebras dorsales', Subtema: '552 FIG', IMAGEN: img('3367d6', '552 FIG') },
        { Número: 4, Estructura: 'Canales vertebrales', Subtema: '552 FIG', IMAGEN: img('3367d6', '552 FIG') },
        { Número: 5, Estructura: 'Apófisis transversas', Subtema: '552 FIG', IMAGEN: img('3367d6', '552 FIG') },
      ],
      '553 FIG': [
        { Número: 1, Estructura: 'Columna vertebral', Subtema: '553 FIG', IMAGEN: img('1a73e8', '553 FIG') },
        { Número: 2, Estructura: 'Esternón', Subtema: '553 FIG', IMAGEN: img('1a73e8', '553 FIG') },
        { Número: 3, Estructura: 'Primera costilla', Subtema: '553 FIG', IMAGEN: img('1a73e8', '553 FIG') },
        { Número: 4, Estructura: 'Séptima costilla', Subtema: '553 FIG', IMAGEN: img('1a73e8', '553 FIG') },
      ],
      '554 FIG': [
        { Número: 1, Estructura: 'Tórax normal', Subtema: '554 FIG', IMAGEN: img('0d47a1', '554 FIG') },
        { Número: 2, Estructura: 'Tórax escoliótico', Subtema: '554 FIG', IMAGEN: img('0d47a1', '554 FIG') },
      ],
    },
  },
  'Region costal': {
    regionName: 'Region costal',
    subtemas: ['560 FIG', '561 FIG', '562 FIG'],
    structuresBySubtema: {
      '560 FIG': [
        { Número: 1, Estructura: 'Costilla típica', Subtema: '560 FIG', IMAGEN: img('1565c0', '560 FIG') },
        { Número: 2, Estructura: 'Cabeza de la costilla', Subtema: '560 FIG', IMAGEN: img('1565c0', '560 FIG') },
        { Número: 3, Estructura: 'Cuello de la costilla', Subtema: '560 FIG', IMAGEN: img('1565c0', '560 FIG') },
      ],
      '561 FIG': [
        { Número: 1, Estructura: 'Articulación costovertebral', Subtema: '561 FIG', IMAGEN: img('1976d2', '561 FIG') },
        { Número: 2, Estructura: 'Articulación costotransversa', Subtema: '561 FIG', IMAGEN: img('1976d2', '561 FIG') },
      ],
      '562 FIG': [
        { Número: 1, Estructura: 'Músculos intercostales externos', Subtema: '562 FIG', IMAGEN: img('1e88e5', '562 FIG') },
        { Número: 2, Estructura: 'Músculos intercostales internos', Subtema: '562 FIG', IMAGEN: img('1e88e5', '562 FIG') },
      ],
    },
  },
  'region mamaria': {
    regionName: 'Region mamaria',
    subtemas: ['571 FIG', '572 FIG'],
    structuresBySubtema: {
      '571 FIG': [
        { Número: 1, Estructura: 'Glándula mamaria', Subtema: '571 FIG', IMAGEN: img('6a1b9a', '571 FIG') },
        { Número: 2, Estructura: 'Pezón', Subtema: '571 FIG', IMAGEN: img('6a1b9a', '571 FIG') },
        { Número: 3, Estructura: 'Areola', Subtema: '571 FIG', IMAGEN: img('6a1b9a', '571 FIG') },
      ],
      '572 FIG': [
        { Número: 1, Estructura: 'Lóbulos glandulares', Subtema: '572 FIG', IMAGEN: img('7b1fa2', '572 FIG') },
        { Número: 2, Estructura: 'Conductos galactóforos', Subtema: '572 FIG', IMAGEN: img('7b1fa2', '572 FIG') },
      ],
    },
  },
  'Region diafragmatica': {
    regionName: 'Region diafragmatica',
    subtemas: ['580 FIG', '581 FIG'],
    structuresBySubtema: {
      '580 FIG': [
        { Número: 1, Estructura: 'Cúpula diafragmática derecha', Subtema: '580 FIG', IMAGEN: img('0097a7', '580 FIG') },
        { Número: 2, Estructura: 'Cúpula diafragmática izquierda', Subtema: '580 FIG', IMAGEN: img('0097a7', '580 FIG') },
        { Número: 3, Estructura: 'Centro frénico', Subtema: '580 FIG', IMAGEN: img('0097a7', '580 FIG') },
      ],
      '581 FIG': [
        { Número: 1, Estructura: 'Hiato esofágico', Subtema: '581 FIG', IMAGEN: img('00838f', '581 FIG') },
        { Número: 2, Estructura: 'Hiato aórtico', Subtema: '581 FIG', IMAGEN: img('00838f', '581 FIG') },
        { Número: 3, Estructura: 'Foramen de la vena cava', Subtema: '581 FIG', IMAGEN: img('00838f', '581 FIG') },
      ],
    },
  },
};

// Placeholder genérico para regiones sin datos mock específicos
function mockRegion(sheetName: string): RegionData {
  return {
    regionName: sheetName,
    subtemas: ['General'],
    structuresBySubtema: {
      General: [
        { Número: 1, Estructura: `Estructura 1 — ${sheetName}`, Subtema: 'General', IMAGEN: img('90a4ae', sheetName) },
        { Número: 2, Estructura: `Estructura 2 — ${sheetName}`, Subtema: 'General', IMAGEN: img('90a4ae', sheetName) },
        { Número: 3, Estructura: `Estructura 3 — ${sheetName}`, Subtema: 'General', IMAGEN: img('90a4ae', sheetName) },
      ],
    },
  };
}

// ─── Exports ─────────────────────────────────────────────────────────────────

export function mockGetHierarchy(): Promise<Tema[]> {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_HIERARCHY), 400));
}

export function mockGetRegionData(sheetName: string): Promise<RegionData> {
  return new Promise(resolve =>
    setTimeout(() => resolve(MOCK_REGION_DATA[sheetName] ?? mockRegion(sheetName)), 600)
  );
}

// ─── Legacy ──────────────────────────────────────────────────────────────────

export const MOCK_THEMES: Theme[] = MOCK_HIERARCHY.map(t => ({ id: t.id, name: t.name }));

const MOCK_DATA: Record<string, ThemeData> = Object.fromEntries(
  Object.entries(MOCK_REGION_DATA).map(([k, v]) => [
    k,
    { themeName: v.regionName, subtemas: v.subtemas, structuresBySubtema: v.structuresBySubtema },
  ])
);

export function mockGetAllThemes(): Promise<Theme[]> {
  return new Promise(resolve => setTimeout(() => resolve(MOCK_THEMES), 400));
}

export function mockGetThemeData(themeName: string): Promise<ThemeData> {
  return new Promise((resolve, reject) =>
    setTimeout(() => {
      const data = MOCK_DATA[themeName];
      if (data) resolve(data);
      else reject(new Error(`Tema "${themeName}" no encontrado en datos de prueba`));
    }, 600)
  );
}
