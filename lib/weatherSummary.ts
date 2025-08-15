/* ------------------------------------------------------------------
 * Human‑readable weather narration helpers
 * ------------------------------------------------------------------
 */

export type Period = 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Day';

export interface WeatherStats {
  temp: number;       // °C
  feels: number;      // °C
  humidity: number;   // %
  clouds: number;     // 0–100 %
  wind: number;       // km h‑1
  windDeg: number;    // °
  rain: number;       // mm h‑1
  snow: number;       // mm h‑1
  pop: number;        // 0–1
  weatherId: number;  // OWM condition id
}

/* ---------- helpers ------------------------------------------------ */
function cardinal(d: number) {
  const pts = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'N'];
  return pts[Math.round(d / 45) % 8];
}
function classifyCond(id: number) {
  if (id >= 200 && id < 300) return 'thunder';
  if (id >= 300 && id < 500) return 'drizzle';
  if (id >= 500 && id < 600) return 'rain';
  if (id >= 600 && id < 700) return 'snow';
  if (id === 800) return 'clear';
  if (id > 800) return 'clouds';
  return 'atmos';
}

/* ---------- line 1 – general sky description ----------------------- */
function skyLine(s: WeatherStats): string {
  const cond = classifyCond(s.weatherId);

  // Refine with cloud cover (%) for clear / clouds buckets
  if (cond === 'clear') {
    return s.clouds < 15
      ? 'Clear skies.'
      : s.clouds < 40
        ? 'Sunny with a few clouds.'
        : 'Fine weather with light clouds, becoming more variable.';
  }
  if (cond === 'clouds') {
    if (s.clouds < 50) return 'Partly cloudy skies.';
    if (s.clouds < 80) return 'Mostly cloudy skies with sunny spells.';
    return 'Very cloudy skies becoming more variable.';
  }
  if (cond === 'rain' || cond === 'drizzle') {
    return 'Plenty of sunny intervals, but showers likely.';
  }
  if (cond === 'thunder') {
    return 'Plenty of sunny intervals, but a risk of thunderstorms developing.';
  }
  if (cond === 'snow') {
    return 'Cloudy with periods of snow.';
  }
  return 'Fine weather with a few clouds, becoming more variable.';
}

/* ---------- line 2 – precipitation phrase -------------------------- */
function precipitationLine(s: WeatherStats): string {
  const cond = classifyCond(s.weatherId);
  const total = s.rain + s.snow;
  const intensity =
    total < 0.2 ? 'Light'
      : total < 1   ? 'Occasional light'
        : total < 4   ? 'Moderate'
          :               'Heavy';

  if (total === 0 && s.pop < 0.05) return 'No precipitation.';
  if (total === 0 && s.pop >= 0.05 && s.pop < 0.3) return 'Low chance of showers.';
  if (total === 0 && s.pop >= 0.3)  return 'Showers possible later.';
  if (cond === 'snow')
    return `${intensity.toLowerCase()} snow showers.`;
  if (cond === 'thunder')
    return 'Showers expected later in the evening.';
  return `${intensity} showers${s.pop > 0.7 ? ' expected' : ', increasingly rare'}.`;
}

/* ---------- line 3 – rain‑risk sentence ---------------------------- */
function rainRiskLine(s: WeatherStats): string {
  const pct = Math.round(s.pop * 100);
  return pct === 0 ? 'No risk of rain.' : `Rain risk: ${pct} %.`;
}

/* ---------- exported helpers --------------------------------------- */
export function generateSummaryLines(
  stats: WeatherStats,
): { weather: string; precipitation: string; risk: string } {
  return {
    weather: skyLine(stats),
    precipitation: precipitationLine(stats),
    risk: rainRiskLine(stats),
  };
}

/* (Optional) one‑liner for the top‑of‑card “day summary” ------------- */
export function generateDayHeadline(stats: WeatherStats): string {
  return skyLine(stats).replace(/\.$/, '');
}
