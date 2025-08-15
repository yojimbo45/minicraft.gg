"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { CityFR } from "@/types"; // Adjust path if necessary

export default function BestCities() {
  const [cities, setCities] = useState<CityFR[]>([]);
  const supabase = createClient();

  useEffect(() => {
    const fetchTopCities = async () => {
      const { data, error } = await supabase
        .from("cities")
        .select("*")
        .order("population", { ascending: false }) // Highest population first
        .limit(20);

      if (error) {
        console.error("Error fetching top cities:", error.message);
      } else if (data) {
        setCities(data);
      }
    };

    fetchTopCities();
  }, [supabase]);

  return (
    <div className="mt-4 w-full pb-6">
      <h2 className="mb-6 text-center text-xl font-bold text-black">
        Top 20 des villes les plus consultées
      </h2>
      <div className="grid w-full grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {cities.map((city) => (
          <div
            key={city.id}
            className="rounded-lg border border-gray-200 p-4 shadow-sm transition-shadow hover:shadow-md"
          >
            <Link href={`/fr/${city.nom_sans_pronom}`} className="block">
              <p className="text-center font-medium text-black">
                {/* If you prefer "METEO X": */}
                METEO {city.nom_sans_pronom}
              </p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
