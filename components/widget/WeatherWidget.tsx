'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type WeatherData = {
  temperature: number;
  wind: number;
  humidity: number;
  pressure: number;
  description: string;
  hourly: { hour: string; temp: number; icon: string }[];
};

export default function WeatherWidget() {
  const [weather, setWeather] = useState<WeatherData | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      const res = await fetch(
        `https://api2.weatheo.com/data/2.5/forecast?q=Paris&units=metric&appid=${process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY}`
      );

      if (!res.ok) {
        console.error('Failed to fetch weather:', res.status);
        return;
      }

      const data = await res.json();

      if (!data.list || !Array.isArray(data.list)) {
        console.error('Invalid weather data:', data);
        return;
      }

      // Get the first 7 forecasts spaced by 3 hours
      const hourly = data.list.slice(0, 7).map((entry: any) => ({
        hour: new Date(entry.dt * 1000).getHours().toString().padStart(2, '0') + ':00',
        temp: Math.round(entry.main.temp),
        icon: entry.weather[0].icon,
      }));

      setWeather({
        temperature: Math.round(data.list[0].main.temp),
        wind: data.list[0].wind.speed,
        humidity: data.list[0].main.humidity,
        pressure: data.list[0].main.pressure,
        description: data.list[0].weather[0].description,
        hourly,
      });
    };

    fetchWeather();
  }, []);

  if (!weather) {
    return <div className="text-center text-sm text-gray-500">Loading widget...</div>;
  }

  return (
    <Link
      href="https://weatheo.com"
      target="_blank"
      className="block w-[436px] max-w-full bg-gradient-to-br from-sky-500 to-blue-600 text-white rounded-xl p-4 shadow-lg text-center no-underline hover:opacity-90 transition"
    >
      <h2 className="text-xl font-semibold mb-1">Paris</h2>

      <div className="flex items-center justify-center gap-3 mb-3">
        <span className="text-5xl font-bold">{weather.temperature}°C</span>
        <img
          src={`/assets/api-icons/${weather.hourly[0].icon}.svg`}
          alt="weather icon"
          width={40}
          height={40}
          className="inline-block"
        />
        <p className="capitalize text-lg">{weather.description}</p>
      </div>

      <div className="flex justify-center gap-4 text-sm mb-3">
        <span>💨 {weather.wind} m/s</span>
        <span>💧 {weather.humidity}%</span>
        <span>🔽 {weather.pressure} hPa</span>
      </div>

      <div className="h-px bg-white/50 my-2" />

      {/* Exactly 7 hourly items, evenly spaced */}
      <div className="grid grid-cols-7 gap-2">
        {weather.hourly.map((entry, i) => (
          <div key={i} className="flex flex-col items-center text-sm">
            <span className="text-white/70 text-xs">{entry.hour}</span>
            <img
              src={`/assets/api-icons/${entry.icon}.svg`}
              width={30}
              height={30}
              alt="icon"
              className="inline-block"
            />
            <span className="text-sm">{entry.temp}°C</span>
          </div>
        ))}
      </div>
    </Link>
  );
}
