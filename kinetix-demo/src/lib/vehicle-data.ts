export type VehicleCategory = "Sedan" | "Hatchback" | "SUV";

export type VehicleSpec = {
  label: string;
  value: string;
};

export type Vehicle = {
  id: string;
  slug: string;
  name: string;
  model: string;
  year: number;
  type: VehicleCategory;
  range: number;
  price: string;
  image: string;
  acceleration: string;
  topSpeed: string;
  description: string;
  tech: string[];
  highlights: string[];
  specs: VehicleSpec[];
  featured?: boolean;
};

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&q=80&w=1200";

export const CATEGORY_ORDER: VehicleCategory[] = ["Sedan", "SUV", "Hatchback"];

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function generateVehicleSlug(name: string, model: string): string {
  return slugify(`${name}-${model}`);
}

export function generateVehicleId(name: string, model: string, year: number): string {
  return `${generateVehicleSlug(name, model)}-${year}`;
}

function buildFallbackVehicle(
  data: Omit<Vehicle, "id" | "slug">
): Vehicle {
  const slug = generateVehicleSlug(data.name, data.model);
  return {
    ...data,
    slug,
    id: generateVehicleId(data.name, data.model, data.year),
  };
}

export const FALLBACK_VEHICLES: Vehicle[] = [
  buildFallbackVehicle({
    name: "Kinetix Prime",
    model: "Prime S",
    year: 2026,
    type: "Sedan",
    price: "BDT 8,500,000",
    range: 520,
    acceleration: "4.2s",
    topSpeed: "220km/h",
    description:
      "A premium long-range sedan built for executive comfort and high efficiency on Bangladesh highways and city roads.",
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad42243c5d?auto=format&fit=crop&q=80&w=1200",
    tech: [
      "Solid-State Battery Pack",
      "Adaptive Cruise Assist",
      "Smart Thermal Control",
      "Vehicle-to-Load (V2L)",
    ],
    highlights: ["AWD Dual Motor", "Fast DC Charging", "Premium Cabin"],
    specs: [
      { label: "Battery", value: "85 kWh" },
      { label: "Warranty", value: "8 Years / 160k km" },
      { label: "Drive", value: "AWD Dual Motor" },
      { label: "Charging", value: "250kW DC Fast" },
    ],
    featured: true,
  }),
  buildFallbackVehicle({
    name: "Kinetix X",
    model: "X Terrain",
    year: 2026,
    type: "SUV",
    price: "BDT 12,000,000",
    range: 480,
    acceleration: "4.8s",
    topSpeed: "200km/h",
    description:
      "A full-size family SUV combining power, safety, and advanced off-road-ready electric control systems.",
    image:
      "https://images.unsplash.com/photo-1606148664166-7969a4857ef0?auto=format&fit=crop&q=80&w=1200",
    tech: [
      "Tri-Motor Torque Vectoring",
      "360 Safety Vision",
      "OTA Software Updates",
      "AI Route Planner",
    ],
    highlights: ["3-Row Seating", "High Ground Clearance", "All-Terrain Modes"],
    specs: [
      { label: "Battery", value: "100 kWh" },
      { label: "Warranty", value: "8 Years / 160k km" },
      { label: "Drive", value: "AWD Tri-Motor" },
      { label: "Ground Clearance", value: "210mm" },
    ],
    featured: true,
  }),
  buildFallbackVehicle({
    name: "Kinetix City",
    model: "City Lite",
    year: 2026,
    type: "Hatchback",
    price: "BDT 4,500,000",
    range: 350,
    acceleration: "7.2s",
    topSpeed: "150km/h",
    description:
      "A compact urban hatchback focused on affordability, easy maneuverability, and low operating cost.",
    image:
      "https://images.unsplash.com/photo-1542362567-b055002b91f4?auto=format&fit=crop&q=80&w=1200",
    tech: [
      "Regenerative Braking Plus",
      "Connected Mobile App",
      "Smart Parking Assist",
      "Efficient City Mode",
    ],
    highlights: ["Compact Footprint", "Excellent Efficiency", "Easy Parking"],
    specs: [
      { label: "Battery", value: "50 kWh" },
      { label: "Warranty", value: "5 Years / 100k km" },
      { label: "Drive", value: "FWD Single Motor" },
      { label: "Length", value: "3.9m" },
    ],
    featured: true,
  }),
];

function normalizeCategory(input: unknown): VehicleCategory | null {
  if (typeof input !== "string") return null;

  const value = input.trim().toLowerCase();
  if (value === "sedan" || value.includes("sedan")) return "Sedan";
  if (value === "hatchback" || value.includes("hatch")) return "Hatchback";
  if (value === "suv" || value.includes("suv")) return "SUV";
  return null;
}

function normalizePrice(input: unknown, fallbackPrice: string): string {
  if (typeof input === "number" && Number.isFinite(input)) {
    return `BDT ${input.toLocaleString("en-US")}`;
  }
  if (typeof input === "string" && input.trim()) {
    return input.trim();
  }
  return fallbackPrice;
}

function normalizeRange(input: unknown, fallbackRange: number): number {
  if (typeof input === "number" && Number.isFinite(input)) return input;
  if (typeof input === "string") {
    const parsed = Number.parseInt(input, 10);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallbackRange;
}

function normalizeYear(input: unknown, fallbackYear: number): number {
  if (typeof input === "number" && Number.isFinite(input)) return input;
  if (typeof input === "string") {
    const parsed = Number.parseInt(input, 10);
    if (Number.isFinite(parsed)) return parsed;
  }
  return fallbackYear;
}

function normalizeStringArray(input: unknown, fallbackValue: string[]): string[] {
  if (Array.isArray(input)) {
    const normalized = input
      .filter((item): item is string => typeof item === "string")
      .map((item) => item.trim())
      .filter(Boolean);
    if (normalized.length > 0) return normalized;
  }
  return fallbackValue;
}

function normalizeSpecs(input: unknown, fallbackSpecs: VehicleSpec[]): VehicleSpec[] {
  if (Array.isArray(input)) {
    const specs = input
      .map((item) => {
        if (
          item &&
          typeof item === "object" &&
          "label" in item &&
          "value" in item &&
          typeof item.label === "string" &&
          typeof item.value === "string"
        ) {
          return { label: item.label, value: item.value };
        }
        return null;
      })
      .filter((item): item is VehicleSpec => item !== null);

    if (specs.length > 0) return specs;
  }

  if (input && typeof input === "object") {
    const objectSpecs = Object.entries(input)
      .filter(([, value]) => typeof value === "string" || typeof value === "number")
      .map(([label, value]) => ({ label, value: String(value) }));
    if (objectSpecs.length > 0) return objectSpecs;
  }

  return fallbackSpecs;
}

export function getFallbackVehicleById(id: string): Vehicle | null {
  return FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null;
}

export function normalizeVehicleRecord(
  raw: Record<string, unknown>,
  id: string
): Vehicle | null {
  const fallback = getFallbackVehicleById(id) ?? FALLBACK_VEHICLES[0];

  const category = normalizeCategory(raw.type ?? raw.category ?? raw.bodyType);
  if (!category) return null;

  const name =
    (typeof raw.name === "string" && raw.name.trim()) ||
    (typeof raw.modelName === "string" && raw.modelName.trim()) ||
    fallback.name;

  const model =
    (typeof raw.model === "string" && raw.model.trim()) ||
    (typeof raw.variant === "string" && raw.variant.trim()) ||
    fallback.model;

  const year = normalizeYear(raw.year, fallback.year);
  const slug =
    (typeof raw.slug === "string" && raw.slug.trim()) ||
    generateVehicleSlug(name, model);

  const image =
    (typeof raw.imageUrl === "string" && raw.imageUrl.trim()) ||
    (typeof raw.image === "string" && raw.image.trim()) ||
    fallback.image ||
    DEFAULT_IMAGE;

  const acceleration =
    (typeof raw.acceleration === "string" && raw.acceleration.trim()) ||
    fallback.acceleration;

  const topSpeed =
    (typeof raw.topSpeed === "string" && raw.topSpeed.trim()) || fallback.topSpeed;

  const description =
    (typeof raw.description === "string" && raw.description.trim()) ||
    fallback.description;

  return {
    id,
    slug,
    name,
    model,
    year,
    type: category,
    range: normalizeRange(raw.rangeKm ?? raw.range, fallback.range),
    price: normalizePrice(raw.priceBdt ?? raw.price, fallback.price),
    image,
    acceleration,
    topSpeed,
    description,
    tech: normalizeStringArray(raw.tech ?? raw.technology, fallback.tech),
    highlights: normalizeStringArray(raw.highlights, fallback.highlights),
    specs: normalizeSpecs(raw.specs, fallback.specs),
    featured: Boolean(raw.featured),
  };
}
