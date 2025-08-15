'use client';

import { useEffect, useState } from 'react';

type DailyForecast = {
  dayLabel: string;
  icon: string;
  max: number;
  min: number;
};

interface WeatherCard {
  city: string;
  currentTemp: number;
  realFeel: number;
  description: string;
  daily: DailyForecast[];
}

export default function DailyWeatherWidget({
                                             city = 'Los Angeles',
                                           }: {
  city?: string;
}) {
  const [data, setData] = useState<WeatherCard | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        const geoRes = await fetch(
          `https://api2.weatheo.com/geo/1.0/direct?q=${encodeURIComponent(city)}&limit=1&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY}`
        );
        if (!geoRes.ok) throw new Error('Geocoding failed');
        const [geo] = await geoRes.json();
        if (!geo) throw new Error('City not found');

        const { lat, lon, name } = geo;

        const forecastRes = await fetch(
          `https://api.openweathermap.org/data/2.5/forecast/daily?lat=${lat}&lon=${lon}&cnt=5&units=metric&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY}`
        );
        if (!forecastRes.ok) throw new Error('Weather fetch failed');
        const w = await forecastRes.json();

        const daily: DailyForecast[] = w.list.slice(0, 5).map((d: any) => ({
          dayLabel: new Intl.DateTimeFormat('en-US', {
            weekday: 'short',
          }).format(d.dt * 1000),
          icon: d.weather[0].icon,
          max: Math.round(d.temp.max),
          min: Math.round(d.temp.min),
        }));

        setData({
          city: name,
          currentTemp: Math.round(w.list[0].temp.day),
          realFeel: Math.round(w.list[0].feels_like.day ?? w.list[0].temp.day),
          description: w.list[0].weather[0].description,
          daily,
        });
      } catch (e: any) {
        console.error(e);
        setError(e.message ?? 'Unknown error');
      }
    }

    fetchWeather();
  }, [city]);

  if (error)
    return (
      <div className="text-red-500 text-sm text-center p-4">
        {error}. Check your API key / quota.
      </div>
    );

  if (!data)
    return (
      <div className="text-center text-sm text-gray-500 p-4">
        Loading weather…
      </div>
    );

  return (
    <a
      href="https://weatheo.com"
      target="_blank"
      className="block max-w-[480px] bg-white rounded-xl shadow-lg p-6 no-underline hover:shadow-xl transition"
    >
      {/* HEADER */}
      <h3 className="uppercase tracking-wide text-gray-500 text-sm mb-2">
        {data.city}
      </h3>

      <div className="flex items-center gap-4 mb-4">
        <img
          src={`/assets/api-icons/${data.daily[0].icon}.svg`}
          alt=""
          className="w-12 h-12 shrink-0"
        />
        <span className="text-6xl font-bold leading-none">
          {data.currentTemp}°
        </span>
        <div className="flex flex-col text-gray-500 text-xs leading-tight">
          <span>
            RealFeel<sup>®</sup> {data.realFeel}°
          </span>
          <span className="capitalize">{data.description}</span>
        </div>
      </div>

      {/* DIVIDER */}
      <hr className="border-gray-200 my-2" />

      {/* DAILY FORECAST */}
      <div className="flex justify-between gap-4 py-1">
        {data.daily.map((d) => (
          <div
            key={d.dayLabel}
            className="flex flex-col items-center min-w-[56px]"
          >
            <span className="text-xs text-gray-500 mb-1">{d.dayLabel}</span>
            <img
              src={`/assets/api-icons/${d.icon}.svg`}
              alt=""
              className="w-8 h-8 mb-1"
            />
            <span className="text-sm font-semibold">{d.max}°</span>
            <span className="text-xs text-gray-400">{d.min}°</span>
          </div>
        ))}
      </div>
    </a>
  );
}
