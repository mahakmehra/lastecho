import type { CountryDataset, CountryName } from "@/types/dataset";

/**
 * Single source of truth for the 10 tracked countries.
 * Map ISO → name via `lib/dataset.ts` (ISO_TO_COUNTRY_NAME).
 */
export const COUNTRIES_DATA: Record<CountryName, CountryDataset> = {
  India: {
    meta: {
      region: "South Asia",
      coordinates: [20.5937, 78.9629],
    },
    climate: {
      temperature_rise: { value: 1.1, unit: "°C" },
      co2_intensity: { value: 1.9, unit: "t per capita" },
      deforestation_rate: { value: 28, unit: "%" },
      sea_level_rise: { value: 3.2, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 120,
      extinct: 18,
      trend: "declining",
    },
    animals: [
      {
        id: "bengal_tiger",
        name: "Bengal Tiger",
        scientific_name: "Panthera tigris tigris",
        indigenous_name: "Bagh",
        status: "endangered",
        population: {
          current: 2500,
          historical: {
            "1900": 100000,
            "1950": 40000,
            "2000": 5000,
            "2025": 2500,
          },
        },
        decline_percent: 97,
        habitat_loss: 40,
        causes: ["deforestation", "climate change", "poaching"],
        climate_link:
          "Rising temperatures and deforestation have reduced forest cover, shrinking tiger habitats significantly.",
        audio: { call: "/sounds/tiger_roar.mp3" },
        image: "/media/species/bengal-tiger.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.1,
        forest_cover: 90,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.7,
        forest_cover: 65,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.1,
        forest_cover: 60,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 1.8,
        forest_cover: 45,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Heatwaves increasing",
        description: "Extreme temperatures affecting wildlife survival in central India.",
      },
      {
        title: "Monsoon volatility",
        description: "Heavier bursts and dry spells stress riparian forest corridors.",
      },
    ],
    global_metrics: {
      biomass: 94.1,
      recovery_species: 1400,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "WWF India", link: "https://www.worldwildlife.org" }],
      suggestions: [
        "Support corridor conservation",
        "Reduce wood footprint",
        "Report snaring incidents",
      ],
    },
  },

  Brazil: {
    meta: {
      region: "Amazon Basin / South America",
      coordinates: [-14.235, -51.9253],
    },
    climate: {
      temperature_rise: { value: 1.35, unit: "°C" },
      co2_intensity: { value: 2.2, unit: "t per capita" },
      deforestation_rate: { value: 42, unit: "%" },
      sea_level_rise: { value: 3.5, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 210,
      extinct: 28,
      trend: "declining",
    },
    animals: [
      {
        id: "jaguar_br",
        name: "Jaguar",
        scientific_name: "Panthera onca",
        indigenous_name: "Onça",
        status: "endangered",
        population: {
          current: 8500,
          historical: {
            "1900": 120000,
            "1950": 55000,
            "2000": 15000,
            "2025": 8500,
          },
        },
        decline_percent: 93,
        habitat_loss: 55,
        causes: ["deforestation", "ranching", "drought"],
        climate_link:
          "Drier seasons and fire regimes push jaguars into conflict zones at forest edges.",
        audio: { call: "/sounds/jaguar_call.mp3" },
        image: "/media/species/jaguar.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
      {
        id: "amazon_dolphin",
        name: "Amazon River Dolphin",
        scientific_name: "Inia geoffrensis",
        indigenous_name: "Boto",
        status: "endangered",
        population: {
          current: 120000,
          historical: {
            "1900": 350000,
            "1950": 280000,
            "2000": 180000,
            "2025": 120000,
          },
        },
        decline_percent: 66,
        habitat_loss: 25,
        causes: ["damming", "pollution", "warming water"],
        climate_link:
          "Reduced rainfall alters flood pulses that botos rely on for feeding.",
        audio: { call: "/sounds/dolphin_click.mp3" },
        image: "/media/species/amazon-dolphin.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.05,
        forest_cover: 98,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.65,
        forest_cover: 72,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.35,
        forest_cover: 58,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.1,
        forest_cover: 40,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Fire season lengthening",
        description: "Drier canopy increases uncontrolled burns across cerrado–forest edges.",
      },
    ],
    global_metrics: {
      biomass: 93.4,
      recovery_species: 980,
      signal_status: "active",
    },
    actions: {
      ngos: [
        { name: "Rainforest Alliance", link: "https://www.rainforest-alliance.org" },
      ],
      suggestions: [
        "Choose deforestation-free supply chains",
        "Fund Indigenous ranger programs",
      ],
    },
  },

  Australia: {
    meta: {
      region: "Oceania",
      coordinates: [-25.2744, 133.7751],
    },
    climate: {
      temperature_rise: { value: 1.55, unit: "°C" },
      co2_intensity: { value: 15.0, unit: "t per capita" },
      deforestation_rate: { value: 18, unit: "%" },
      sea_level_rise: { value: 3.8, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 180,
      extinct: 35,
      trend: "declining",
    },
    animals: [
      {
        id: "koala_au",
        name: "Koala",
        scientific_name: "Phascolarctos cinereus",
        indigenous_name: "Koala",
        status: "endangered",
        population: {
          current: 50000,
          historical: {
            "1900": 500000,
            "1950": 200000,
            "2000": 100000,
            "2025": 50000,
          },
        },
        decline_percent: 90,
        habitat_loss: 48,
        causes: ["wildfire", "drought", "urban expansion"],
        climate_link:
          "Hotter, drier summers reduce eucalyptus nutrition and raise heat stress mortality.",
        audio: { call: "/sounds/koala.mp3" },
        image: "/media/species/koala.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.08,
        forest_cover: 35,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.8,
        forest_cover: 28,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.55,
        forest_cover: 22,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.4,
        forest_cover: 16,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Megafires",
        description: "Compound drought + heatwaves torch millions of hectares annually.",
      },
    ],
    global_metrics: {
      biomass: 92.8,
      recovery_species: 720,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "WWF Australia", link: "https://www.wwf.org.au" }],
      suggestions: [
        "Restore koala corridors",
        "Electrify grids faster",
      ],
    },
  },

  Canada: {
    meta: {
      region: "North America (boreal & Arctic)",
      coordinates: [56.1304, -106.3468],
    },
    climate: {
      temperature_rise: { value: 1.85, unit: "°C" },
      co2_intensity: { value: 15.4, unit: "t per capita" },
      deforestation_rate: { value: 6, unit: "%" },
      sea_level_rise: { value: 2.1, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 55,
      extinct: 9,
      trend: "declining",
    },
    animals: [
      {
        id: "polar_bear_na",
        name: "Polar Bear",
        scientific_name: "Ursus maritimus",
        indigenous_name: "Nanuk",
        status: "vulnerable",
        population: {
          current: 19000,
          historical: {
            "1900": 30000,
            "1950": 28000,
            "2000": 23000,
            "2025": 19000,
          },
        },
        decline_percent: 37,
        habitat_loss: 60,
        causes: ["sea ice loss", "warming Arctic"],
        climate_link:
          "Earlier sea-ice breakup shortens hunting season on the ice edge.",
        audio: { call: "/sounds/polar_ambient.mp3" },
        image: "/media/species/polar-bear.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.12,
        forest_cover: 68,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 1.1,
        forest_cover: 62,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.85,
        forest_cover: 58,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.7,
        forest_cover: 52,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Permafrost thaw",
        description: "Infrastructure and peatlands destabilize across northern territories.",
      },
    ],
    global_metrics: {
      biomass: 95.0,
      recovery_species: 510,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "Polar Bears International", link: "https://polarbearsinternational.org" }],
      suggestions: [
        "Cut methane leaks",
        "Support Arctic monitoring",
      ],
    },
  },

  Indonesia: {
    meta: {
      region: "Southeast Asia (archipelago)",
      coordinates: [-0.7893, 113.9213],
    },
    climate: {
      temperature_rise: { value: 1.22, unit: "°C" },
      co2_intensity: { value: 2.5, unit: "t per capita" },
      deforestation_rate: { value: 48, unit: "%" },
      sea_level_rise: { value: 4.1, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 165,
      extinct: 20,
      trend: "declining",
    },
    animals: [
      {
        id: "sumatran_orangutan",
        name: "Sumatran Orangutan",
        scientific_name: "Pongo abelii",
        indigenous_name: "Mawas",
        status: "critically_endangered",
        population: {
          current: 4500,
          historical: {
            "1900": 60000,
            "1950": 25000,
            "2000": 7000,
            "2025": 4500,
          },
        },
        decline_percent: 92,
        habitat_loss: 70,
        causes: ["palm oil", "logging", "fires"],
        climate_link:
          "El Niño droughts ignite peatlands that fragment remaining montane forest.",
        audio: { call: "/sounds/orangutan_long.mp3" },
        image: "/media/species/sumatran-orangutan.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.06,
        forest_cover: 88,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.55,
        forest_cover: 52,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.22,
        forest_cover: 38,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 1.95,
        forest_cover: 25,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Peat fire haze",
        description: "Carbon-rich soils smolder for months, harming respiratory health and forests.",
      },
    ],
    global_metrics: {
      biomass: 91.2,
      recovery_species: 620,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "Orangutan Foundation International", link: "https://orangutan.org" }],
      suggestions: [
        "Verify RSPO palm sourcing",
        "Restore riparian buffers",
      ],
    },
  },

  Kenya: {
    meta: {
      region: "East Africa",
      coordinates: [-0.0236, 37.9062],
    },
    climate: {
      temperature_rise: { value: 1.18, unit: "°C" },
      co2_intensity: { value: 0.45, unit: "t per capita" },
      deforestation_rate: { value: 22, unit: "%" },
      sea_level_rise: { value: 2.9, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 95,
      extinct: 11,
      trend: "declining",
    },
    animals: [
      {
        id: "african_elephant_ke",
        name: "African Elephant",
        scientific_name: "Loxodonta africana",
        indigenous_name: "Ndovu",
        status: "endangered",
        population: {
          current: 36000,
          historical: {
            "1900": 120000,
            "1950": 80000,
            "2000": 45000,
            "2025": 36000,
          },
        },
        decline_percent: 70,
        habitat_loss: 35,
        causes: ["poaching", "drought", "farmland expansion"],
        climate_link:
          "Longer dry seasons shrink waterholes and forage along migration routes.",
        audio: { call: "/sounds/elephant_rumble.mp3" },
        image: "/media/species/african-elephant.webp",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.04,
        forest_cover: 42,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.6,
        forest_cover: 32,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.18,
        forest_cover: 27,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 1.9,
        forest_cover: 18,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Drought cycles",
        description: "Pastoral pressure and crop failures increase human–wildlife overlap.",
      },
    ],
    global_metrics: {
      biomass: 93.0,
      recovery_species: 880,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "Sheldrick Wildlife Trust", link: "https://www.sheldrickwildlifetrust.org" }],
      suggestions: [
        "Fund community water projects",
        "Anti-poaching telemetry",
      ],
    },
  },

  "United States": {
    meta: {
      region: "North America",
      coordinates: [37.0902, -95.7129],
    },
    climate: {
      temperature_rise: { value: 1.42, unit: "°C" },
      co2_intensity: { value: 14.2, unit: "t per capita" },
      deforestation_rate: { value: 8, unit: "%" },
      sea_level_rise: { value: 3.4, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 95,
      extinct: 22,
      trend: "declining",
    },
    animals: [
      {
        id: "monarch_us",
        name: "Monarch Butterfly",
        scientific_name: "Danaus plexippus",
        indigenous_name: "Monarch",
        status: "endangered",
        population: {
          current: 22000000,
          historical: {
            "1900": 800000000,
            "1950": 400000000,
            "2000": 120000000,
            "2025": 22000000,
          },
        },
        decline_percent: 97,
        habitat_loss: 55,
        causes: ["milkweed loss", "pesticides", "climate shifts"],
        climate_link:
          "Warmer winters disrupt overwintering cues in Mexico and coastal California.",
        audio: { call: "/sounds/silence_insect.mp3" },
        image: "/media/species/monarch-butterfly.avif",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.1,
        forest_cover: 48,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.75,
        forest_cover: 40,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.42,
        forest_cover: 36,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.2,
        forest_cover: 30,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Western megadrought",
        description: "Snowpack loss alters river flows that underpin migration stopovers.",
      },
    ],
    global_metrics: {
      biomass: 94.5,
      recovery_species: 1500,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "Xerces Society", link: "https://www.xerces.org" }],
      suggestions: [
        "Plant native milkweed",
        "Reduce lawn pesticides",
      ],
    },
  },

  Norway: {
    meta: {
      region: "Northern Europe / Arctic",
      coordinates: [60.472, 8.4689],
    },
    climate: {
      temperature_rise: { value: 2.1, unit: "°C" },
      co2_intensity: { value: 7.8, unit: "t per capita" },
      deforestation_rate: { value: 3, unit: "%" },
      sea_level_rise: { value: 2.4, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 38,
      extinct: 4,
      trend: "declining",
    },
    animals: [
      {
        id: "arctic_fox_no",
        name: "Arctic Fox",
        scientific_name: "Vulpes lagopus",
        indigenous_name: "Rev",
        status: "vulnerable",
        population: {
          current: 220000,
          historical: {
            "1900": 400000,
            "1950": 350000,
            "2000": 280000,
            "2025": 220000,
          },
        },
        decline_percent: 45,
        habitat_loss: 30,
        causes: ["competition with red fox", "warming tundra"],
        climate_link:
          "Shrubs invade tundra as temperatures rise, favoring red fox over Arctic fox.",
        audio: { call: "/sounds/wind_tundra.mp3" },
        image: "/media/species/arctic-fox.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.15,
        forest_cover: 38,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 1.2,
        forest_cover: 40,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 2.1,
        forest_cover: 42,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.9,
        forest_cover: 44,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Rain-on-snow events",
        description: "Icing locks away reindeer forage during Arctic winter thaws.",
      },
    ],
    global_metrics: {
      biomass: 96.2,
      recovery_species: 420,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "Bellona Foundation", link: "https://bellona.org" }],
      suggestions: [
        "Electrify North Sea platforms",
        "Protect coastal kelp",
      ],
    },
  },

  Madagascar: {
    meta: {
      region: "Indian Ocean (biodiversity hotspot)",
      coordinates: [-18.7669, 46.8691],
    },
    climate: {
      temperature_rise: { value: 1.28, unit: "°C" },
      co2_intensity: { value: 0.35, unit: "t per capita" },
      deforestation_rate: { value: 52, unit: "%" },
      sea_level_rise: { value: 3.6, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 600,
      extinct: 48,
      trend: "declining",
    },
    animals: [
      {
        id: "ring_tailed_lemur",
        name: "Ring-tailed Lemur",
        scientific_name: "Lemur catta",
        indigenous_name: "Maky",
        status: "endangered",
        population: {
          current: 2000,
          historical: {
            "1900": 1000000,
            "1950": 400000,
            "2000": 10000,
            "2025": 2000,
          },
        },
        decline_percent: 99,
        habitat_loss: 80,
        causes: ["slash-and-burn", "charcoal", "cyclones"],
        climate_link:
          "More intense cyclones destroy gallery forest while droughts limit regrowth.",
        audio: { call: "/sounds/lemur_call.mp3" },
        image: "/media/species/ring-tailed-lemur.jpg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.05,
        forest_cover: 92,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.55,
        forest_cover: 40,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.28,
        forest_cover: 22,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.0,
        forest_cover: 12,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Cyclone intensification",
        description: "Indian Ocean storms erode soils and fragment lemur forest patches.",
      },
    ],
    global_metrics: {
      biomass: 88.5,
      recovery_species: 310,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "Lemur Conservation Network", link: "https://lemurconservationnetwork.org" }],
      suggestions: [
        "Fuel-efficient cookstoves",
        "Ecotourism fees to parks",
      ],
    },
  },

  China: {
    meta: {
      region: "East Asia",
      coordinates: [35.8617, 104.1954],
    },
    climate: {
      temperature_rise: { value: 1.32, unit: "°C" },
      co2_intensity: { value: 8.0, unit: "t per capita" },
      deforestation_rate: { value: 22, unit: "%" },
      sea_level_rise: { value: 3.3, unit: "mm/year" },
    },
    biodiversity: {
      endangered: 140,
      extinct: 18,
      trend: "declining",
    },
    animals: [
      {
        id: "giant_panda",
        name: "Giant Panda",
        scientific_name: "Ailuropoda melanoleuca",
        indigenous_name: "大熊猫",
        status: "vulnerable",
        population: {
          current: 1900,
          historical: {
            "1900": 5000,
            "1950": 3000,
            "2000": 1200,
            "2025": 1900,
          },
        },
        decline_percent: 62,
        habitat_loss: 35,
        causes: ["historical logging", "bamboo die-offs", "fragmentation"],
        climate_link:
          "Synchronized bamboo flowering failures under drought stress food supply.",
        audio: { call: "/sounds/panda_bleat.mp3" },
        image: "/media/species/giant-panda.jpeg",
        extinction: { is_extinct: false, last_seen: null },
      },
    ],
    timeline: {
      "1900": {
        temperature_rise: 0.08,
        forest_cover: 28,
        species_health: "stable",
      },
      "2000": {
        temperature_rise: 0.65,
        forest_cover: 22,
        species_health: "declining",
      },
      "2025": {
        temperature_rise: 1.32,
        forest_cover: 24,
        species_health: "critical",
      },
      "2050": {
        temperature_rise: 2.05,
        forest_cover: 26,
        species_health: "collapse",
      },
    },
    hazards: [
      {
        title: "Yellow River flow stress",
        description: "Glacier-fed runoff becomes more variable with seasonal heat spikes.",
      },
    ],
    global_metrics: {
      biomass: 93.8,
      recovery_species: 2100,
      signal_status: "active",
    },
    actions: {
      ngos: [{ name: "WWF China", link: "https://www.worldwildlife.org" }],
      suggestions: [
        "Expand bamboo corridors",
        "Low-carbon cooling in cities",
      ],
    },
  },
};
