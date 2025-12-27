export interface CountryListItem {
  cca3: string;
  name: { common: string; official: string };
  region?: string;
  subregion?: string;
  capital?: string[];
  population?: number;
  flags?: { png?: string; svg?: string; alt?: string };
}

export interface CountryDetail extends CountryListItem {
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  timezones?: string[];
  borders?: string[];
  maps?: { googleMaps?: string; openStreetMaps?: string };
  coatOfArms?: { png?: string; svg?: string };
  continents?: string[];
}
