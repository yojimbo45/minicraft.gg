/*  lib/aqi.ts
    ───────────────────────────────────────────────────────────────────
    Centralised AQI logic shared by AqiTabs, AirQuality, AqiDetails…
*/
import type { AirPollutionEntry } from '@/types';

export const pollutants = ['pm2_5', 'pm10', 'no2', 'so2', 'co', 'o3'] as const;
export type PollutantKey = typeof pollutants[number];

/* US‑EPA 24 h / 1 h break‑points (ppm / ppb for gases) */
export const BREAKPOINTS: Record<PollutantKey, { cLow: number; cHigh: number; iLow: number; iHigh: number }[]> = {
  pm2_5: [
    { cLow: 0.0, cHigh: 12.0, iLow: 0, iHigh: 50 },
    { cLow: 12.1, cHigh: 35.4, iLow: 51, iHigh: 100 },
    { cLow: 35.5, cHigh: 55.4, iLow: 101, iHigh: 150 },
    { cLow: 55.5, cHigh: 150.4, iLow: 151, iHigh: 200 },
    { cLow: 150.5, cHigh: 250.4, iLow: 201, iHigh: 300 },
    { cLow: 250.5, cHigh: 350.4, iLow: 301, iHigh: 400 },
    { cLow: 350.5, cHigh: 500.4, iLow: 401, iHigh: 500 },
  ],
  pm10: [
    { cLow: 0, cHigh: 54, iLow: 0, iHigh: 50 },
    { cLow: 55, cHigh: 154, iLow: 51, iHigh: 100 },
    { cLow: 155, cHigh: 254, iLow: 101, iHigh: 150 },
    { cLow: 255, cHigh: 354, iLow: 151, iHigh: 200 },
    { cLow: 355, cHigh: 424, iLow: 201, iHigh: 300 },
    { cLow: 425, cHigh: 504, iLow: 301, iHigh: 400 },
    { cLow: 505, cHigh: 604, iLow: 401, iHigh: 500 },
  ],
  no2: [
    { cLow: 0, cHigh: 53, iLow: 0, iHigh: 50 },
    { cLow: 54, cHigh: 100, iLow: 51, iHigh: 100 },
    { cLow: 101, cHigh: 360, iLow: 101, iHigh: 150 },
    { cLow: 361, cHigh: 649, iLow: 151, iHigh: 200 },
    { cLow: 650, cHigh: 1249, iLow: 201, iHigh: 300 },
    { cLow: 1250, cHigh: 1649, iLow: 301, iHigh: 400 },
    { cLow: 1650, cHigh: 2049, iLow: 401, iHigh: 500 },
  ],
  so2: [
    { cLow: 0, cHigh: 35, iLow: 0, iHigh: 50 },
    { cLow: 36, cHigh: 75, iLow: 51, iHigh: 100 },
    { cLow: 76, cHigh: 185, iLow: 101, iHigh: 150 },
    { cLow: 186, cHigh: 304, iLow: 151, iHigh: 200 },
    { cLow: 305, cHigh: 604, iLow: 201, iHigh: 300 },
    { cLow: 605, cHigh: 804, iLow: 301, iHigh: 400 },
    { cLow: 805, cHigh: 1004, iLow: 401, iHigh: 500 },
  ],
  co: [
    { cLow: 0.0, cHigh: 4.4, iLow: 0, iHigh: 50 },
    { cLow: 4.5, cHigh: 9.4, iLow: 51, iHigh: 100 },
    { cLow: 9.5, cHigh: 12.4, iLow: 101, iHigh: 150 },
    { cLow: 12.5, cHigh: 15.4, iLow: 151, iHigh: 200 },
    { cLow: 15.5, cHigh: 30.4, iLow: 201, iHigh: 300 },
    { cLow: 30.5, cHigh: 40.4, iLow: 301, iHigh: 400 },
    { cLow: 40.5, cHigh: 50.4, iLow: 401, iHigh: 500 },
  ],
  /* 8‑h O3 (µg/m³→ppb conversion below)                              */
  o3: [
    { cLow: 0, cHigh: 54, iLow: 0, iHigh: 50 },
    { cLow: 55, cHigh: 70, iLow: 51, iHigh: 100 },
    { cLow: 71, cHigh: 85, iLow: 101, iHigh: 150 },
    { cLow: 86, cHigh: 105, iLow: 151, iHigh: 200 },
    { cLow: 106, cHigh: 200, iLow: 201, iHigh: 300 },
    { cLow: 201, cHigh: 300, iLow: 301, iHigh: 400 },
    { cLow: 301, cHigh: 400, iLow: 401, iHigh: 500 },
  ],
};

/* µg / m³  →  ppm / ppb conversion factors required by breakpoint table */
const CONVERT_TO_BP_UNITS: Record<PollutantKey, (v: number) => number> = {
  pm2_5: (v) => v,
  pm10:  (v) => v,
  no2:   (v) => v / 1.88,   // µg/m³ ➜ ppb
  so2:   (v) => v / 2.62,
  co:    (v) => v * 0.00087, // µg/m³ ➜ ppm
  o3:    (v) => v / 2.00,    // µg/m³ ➜ ppb (approx.)
};

/* Human‑readable meta data used in UIs */
export const POLLUTANT_INFO: Record<PollutantKey, { label: string; unit: string; desc: string }> = {
  pm2_5:{ label: 'PM 2.5', unit: 'µg/m³', desc: 'Fine particulate matter ≤ 2.5 µm – penetrates deep into lungs & bloodstream.' },
  pm10: { label: 'PM 10',  unit: 'µg/m³', desc: 'Coarse particulate matter ≤ 10 µm – causes respiratory irritation.' },
  no2:  { label: 'NO₂',    unit: 'µg/m³', desc: 'Nitrogen dioxide – aggravates asthma, lowers immunity to infections.' },
  so2:  { label: 'SO₂',    unit: 'µg/m³', desc: 'Sulphur dioxide – irritates eyes, nose, throat; forms harmful aerosols.' },
  co:   { label: 'CO',     unit: 'µg/m³', desc: 'Carbon monoxide – reduces oxygen delivery to organs & tissues.' },
  o3:   { label: 'O₃',     unit: 'µg/m³', desc: 'Ground‑level ozone – triggers breathing difficulty & throat irritation.' },
};

/* ──────────────── Pure functions ──────────────── */

export const computePollutantAQI = (p: PollutantKey, raw: number): number => {
  const val = CONVERT_TO_BP_UNITS[p](raw);
  const bp  = BREAKPOINTS[p].find(b => val >= b.cLow && val <= b.cHigh);
  return bp
    ? Math.round(((bp.iHigh - bp.iLow) / (bp.cHigh - bp.cLow)) * (val - bp.cLow) + bp.iLow)
    : -1;
};

export const computeOverallAQI = (components: AirPollutionEntry['components']): number => {
  /* EPA overall = MAX of pollutant AQIs – O₃ excluded here because it      *
   * requires an 8‑hour average that the 1‑hour OpenWeather endpoint lacks. */
  const list: PollutantKey[] = ['pm2_5', 'pm10', 'co', 'no2', 'so2'];
  return Math.max(...list.map(p => computePollutantAQI(p, components[p])));
};

/* Category & colour helpers */

export const getAQICategory = (aqi: number): string => {
  if (aqi <=  50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy (SG)';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
};

export const getAQIColor = (aqi: number): string => {
  if (aqi <=  50) return '#4CAF50';
  if (aqi <= 100) return '#FFEB3B';
  if (aqi <= 150) return '#FF9800';
  if (aqi <= 200) return '#F44336';
  if (aqi <= 300) return '#9C27B0';
  return '#7E0023';
};

export const scaleRows = [
  { max:  50, txt: 'The air quality is ideal for most individuals; enjoy your normal outdoor activities.' },
  { max: 100, txt: 'Generally acceptable. Sensitive groups may experience minor symptoms.' },
  { max: 150, txt: 'Unhealthy for sensitive groups. Limit outdoor exposure if symptomatic.' },
  { max: 200, txt: 'Unhealthy. Everyone may begin to experience health effects.' },
  { max: 300, txt: 'Very Unhealthy. Serious risk for sensitive people. Stay indoors.' },
  { max: 500, txt: 'Hazardous. Serious health effects for all. Avoid outdoor activities.' },
];