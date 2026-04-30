export interface Country {
  name: {
    common: string;
    official: string;
  };
  flags: {
    png: string;
    svg: string;
    alt?: string;
  };
}

export interface CountryDetail extends Country {
  cca3: string;
  capital?: string[];
  region: string;
  subregion?: string;
  population: number;
  area: number;
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  timezones: string[];
  continents: string[];
  borders?: string[];
  maps: {
    googleMaps: string;
    openStreetMaps: string;
  };
  latlng: number[];
}

export interface Trip {
  id: string;
  name: string;
  countries: Country[];
  createdAt: string;
}
