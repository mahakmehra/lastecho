/** Schema for /data/countriesData — powers map, drawer, timeline, extinction UI */

export type SpeciesHealth =
  | "stable"
  | "declining"
  | "critical"
  | "collapse";

export type AnimalStatus =
  | "stable"
  | "vulnerable"
  | "endangered"
  | "critically_endangered"
  | "extinct";

export interface ClimateMetric {
  value: number;
  unit: string;
}

export interface AnimalDef {
  id: string;
  name: string;
  scientific_name: string;
  indigenous_name: string;
  status: AnimalStatus;
  population: {
    current: number;
    historical: Record<string, number>;
  };
  decline_percent: number;
  habitat_loss: number;
  causes: string[];
  climate_link: string;
  audio: { call: string };
  image: string;
  extinction: {
    is_extinct: boolean;
    last_seen: string | null;
  };
}

export interface TimelinePoint {
  temperature_rise: number;
  forest_cover: number;
  species_health: SpeciesHealth;
}

export interface CountryDataset {
  meta: {
    region: string;
    /** [latitude, longitude] — centroid for markers / zoom */
    coordinates: [number, number];
  };
  climate: {
    temperature_rise: ClimateMetric;
    co2_intensity: ClimateMetric;
    deforestation_rate: ClimateMetric;
    sea_level_rise: ClimateMetric;
  };
  biodiversity: {
    endangered: number;
    extinct: number;
    trend: string;
  };
  animals: AnimalDef[];
  timeline: Record<string, TimelinePoint>;
  hazards: { title: string; description: string }[];
  global_metrics: {
    biomass: number;
    recovery_species: number;
    signal_status: string;
  };
  actions: {
    ngos: { name: string; link: string }[];
    suggestions: string[];
  };
}

export type CountryName =
  | "India"
  | "Brazil"
  | "Australia"
  | "Canada"
  | "Indonesia"
  | "Kenya"
  | "United States"
  | "Norway"
  | "Madagascar"
  | "China";
