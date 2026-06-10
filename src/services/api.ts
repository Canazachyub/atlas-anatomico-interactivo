import type { Tema, RegionData, Theme, ThemeData } from '../types';
import {
  mockGetHierarchy,
  mockGetRegionData,
  mockGetAllThemes,
  mockGetThemeData,
} from './mockData';

const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL as string | undefined;

export async function getHierarchy(): Promise<Tema[]> {
  if (!APPS_SCRIPT_URL) return mockGetHierarchy();
  const res = await fetch(`${APPS_SCRIPT_URL}?action=getHierarchy`);
  if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
  return res.json();
}

export async function getRegionData(sheetName: string): Promise<RegionData> {
  if (!APPS_SCRIPT_URL) return mockGetRegionData(sheetName);
  const res = await fetch(
    `${APPS_SCRIPT_URL}?action=getRegionData&sheet=${encodeURIComponent(sheetName)}`
  );
  if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
  return res.json();
}

// ─── Legacy ──────────────────────────────────────────────────────────────────

export async function getAllThemes(): Promise<Theme[]> {
  if (!APPS_SCRIPT_URL) return mockGetAllThemes();
  const res = await fetch(`${APPS_SCRIPT_URL}?action=getAllThemes`);
  if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
  return res.json();
}

export async function getThemeData(themeName: string): Promise<ThemeData> {
  if (!APPS_SCRIPT_URL) return mockGetThemeData(themeName);
  const res = await fetch(
    `${APPS_SCRIPT_URL}?action=getThemeData&theme=${encodeURIComponent(themeName)}`
  );
  if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
  return res.json();
}
