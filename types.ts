// types.ts

// app/fr/[city]/[forecastDay]/types.ts (or in a central types file)
export type ForecastDayParams = {
  city: string;
  forecastDay: string;   // slug you chose such as  "weather-forecast-wednesday"
};

export interface CityWeatherProps {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  breadcrumb: string[];
}

export interface AirPollutionEntry {
  dt: number;
  main: { aqi: number };
  components: {
    co: number;
    no: number;
    no2: number;
    o3: number;
    so2: number;
    pm2_5: number;
    pm10: number;
    nh3: number;
  };
}


export interface AirPollutionData {
  coord: { lon: number; lat: number };
  list: AirPollutionEntry[];
}

export interface WeatherData {
  lat: number; // ✅ add this
  lon: number; // ✅ add this

  hourly?: any;
  daily?: any;
  air?: any;
  moon?: {
    illumination: string;
    moonrise: string;
    phase: string;
    nextNewMoon: string;
    sunrise: string;
    sunset: string;
    daylightHours: string;
    sunriseEnd: string;
    goldenHourEnd: string;
    solarNoon: string;
    goldenHour: string;
    sunsetStart: string;
    dusk: string;
    nauticalDusk: string;
    night: string;
    nadir: string;
    nightEnd: string;
    nauticalDawn: string;
    dawn: string;
  };
}




export interface Department {
  num_dep: string;
  dep_name: string;
  region_name: string;
}

export interface RegionsData {
  regions_slugs: Record<string, string>;
}

// types.ts
// Adjust path as needed
export interface GeolocationData {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  continent: string;
  region: string;
  regionCode: string;
  metroCode: string;
  postalCode: string;
  timezone: string;
}


export interface CityFR {
  id: number; // 👈 Add this if your DB includes it
  code_insee: number;
  nom_standard: string;
  nom_sans_pronom: string;
  nom_a: string;
  nom_de: string;
  nom_standard_majuscule: string;
  typecom: string;
  typecom_texte: string;
  reg_code: number;
  reg_nom: string;
  dep_code: number;
  dep_nom: string;
  canton_code: number;
  canton_nom: string;
  epci_code: number;
  epci_nom: string;
  academie_code: number;
  academie_nom: string;
  code_postal: number;
  codes_postaux: string;
  zone_emploi: number;
  code_insee_centre_zone_emploi: number;
  code_unite_urbaine: number;
  nom_unite_urbaine: string;
  taille_unite_urbaine: number;
  type_commune_unite_urbaine: string;
  statut_commune_unite_urbaine: string;
  population: number;
  superficie_hectare: number;
  superficie_km2: number;
  densite: number;
  altitude_moyenne: number;
  altitude_minimale: number;
  altitude_maximale: number;
  latitude_mairie: string;
  longitude_mairie: string;
  latitude_centre: string;
  longitude_centre: string;
  grille_densite: number;
  grille_densite_texte: string;
  niveau_equipements_services: number;
  niveau_equipements_services_texte: string;
  gentile: string;
  url_wikipedia: string;
  url_villedereve: string;
  region_slug: string;
  city_slug: string;
  city: string;

}

export interface WorldwideCity {
  id: number;
  city: string;
  city_ascii: string;
  lat: number;
  lng: number;
  country: string;
  iso2: string;
  iso3: string;
  admin_name: string;
  capital: string;
  population: number;
  region_slug: string;
  city_slug: string;
}
