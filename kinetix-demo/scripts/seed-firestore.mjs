import fs from "node:fs";
import path from "node:path";
import { initializeApp, getApp, getApps } from "firebase/app";
import { doc, getFirestore, setDoc } from "firebase/firestore";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  const lines = content.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq < 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, "");
    if (key && !(key in process.env)) {
      process.env[key] = value;
    }
  }
}

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function generateVehicleSlug(name, model) {
  return slugify(`${name}-${model}`);
}

function generateVehicleId(name, model, year) {
  return `${generateVehicleSlug(name, model)}-${year}`;
}

const root = process.cwd();
loadEnvFile(path.join(root, ".env.local"));

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const required = Object.entries(firebaseConfig);
const missing = required.filter(([, value]) => !value || !String(value).trim());

if (missing.length > 0) {
  console.error("Missing Firebase env vars:", missing.map(([key]) => key).join(", "));
  process.exit(1);
}

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
const db = getFirestore(app);

const seedVehicles = [
  {
    name: "Kinetix Prime",
    model: "Prime S",
    year: 2026,
    type: "Sedan",
    rangeKm: 520,
    priceBdt: 8500000,
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad42243c5d?auto=format&fit=crop&q=80&w=1200",
    acceleration: "4.2s",
    topSpeed: "220km/h",
    description:
      "A premium long-range sedan built for executive comfort and high efficiency on Bangladesh highways and city roads.",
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
  },
  {
    name: "Kinetix X",
    model: "X Terrain",
    year: 2026,
    type: "SUV",
    rangeKm: 480,
    priceBdt: 12000000,
    image:
      "https://images.unsplash.com/photo-1606148664166-7969a4857ef0?auto=format&fit=crop&q=80&w=1200",
    acceleration: "4.8s",
    topSpeed: "200km/h",
    description:
      "A full-size family SUV combining power, safety, and advanced off-road-ready electric control systems.",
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
  },
  {
    name: "Kinetix City",
    model: "City Lite",
    year: 2026,
    type: "Hatchback",
    rangeKm: 350,
    priceBdt: 4500000,
    image:
      "https://images.unsplash.com/photo-1542362567-b055002b91f4?auto=format&fit=crop&q=80&w=1200",
    acceleration: "7.2s",
    topSpeed: "150km/h",
    description:
      "A compact urban hatchback focused on affordability, easy maneuverability, and low operating cost.",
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
  },
  {
    name: "BYD",
    model: "Seal Extended Range RWD",
    year: 2025,
    type: "Sedan",
    rangeKm: 570,
    priceBdt: 8990000,
    image:
      "https://images.unsplash.com/photo-1609708536965-87ac8995017c?auto=format&fit=crop&q=80&w=1200",
    acceleration: "5.9s",
    topSpeed: "180km/h",
    description:
      "The long-distance cruiser of the Seal lineup. This Rear-Wheel Drive variant prioritizes maximum range, making it ideal for inter-city trips (e.g., Dhaka to Sylhet or Chattogram) without the anxiety of frequent charging stops.",
    tech: [
      "Cell-to-Body (CTB) Battery Integration",
      "800V High-Voltage Platform",
      "iTAC",
    ],
    highlights: ["570km Max Range", "RWD Efficiency", "Long-Distance Ready"],
    specs: [
      { label: "Battery", value: "82.56 kWh LFP Blade" },
      { label: "Drive", value: "RWD Single Motor" },
      { label: "0-100 km/h", value: "5.9s" },
      { label: "Max Range", value: "570 km WLTP" },
    ],
    featured: false,
  },
  {
    name: "BYD",
    model: "Atto 3 Extended Range",
    year: 2025,
    type: "SUV",
    rangeKm: 420,
    priceBdt: 5590000,
    image:
      "https://images.unsplash.com/photo-1622519486396-6dd2b5c31f10?auto=format&fit=crop&q=80&w=1200",
    acceleration: "7.3s",
    topSpeed: "160km/h",
    description:
      "A compact SUV well-suited for Dhaka's urban landscape. It offers high ground clearance for speed bumps and water-logging, a 5-star Euro NCAP safety rating, and a quirky, gym-inspired interior with a rotating central touchscreen.",
    tech: [
      "e-Platform 3.0",
      "Blade Battery Technology",
      "Vehicle-to-Load (V2L)",
    ],
    highlights: ["Rotating Infotainment Screen", "High Ground Clearance", "5-Star NCAP Safety"],
    specs: [
      { label: "Battery", value: "60.48 kWh LFP Blade" },
      { label: "Range", value: "420 km" },
      { label: "0-100 km/h", value: "7.3s" },
      { label: "Safety Rating", value: "5-Star Euro NCAP" },
    ],
    featured: false,
  },
  {
    name: "BYD",
    model: "Atto 3 Standard Range",
    year: 2025,
    type: "SUV",
    rangeKm: 345,
    priceBdt: 4990000,
    image:
      "https://images.unsplash.com/photo-1622519486396-6dd2b5c31f10?auto=format&fit=crop&q=80&w=1200",
    acceleration: "7.3s",
    topSpeed: "160km/h",
    description:
      "The more accessible version of the Atto 3. It retains all the premium build quality, safety features (7 airbags, Level 2 ADAS), and technology of the higher trim but with a battery pack optimized for 100% urban commuting.",
    tech: [
      "e-Platform 3.0",
      "Blade Battery Technology",
      "Vehicle-to-Load (V2L)",
    ],
    highlights: ["High-Safety LFP Platform", "Urban Optimized", "7-Airbag Safety Suite"],
    specs: [
      { label: "Battery", value: "49.92 kWh LFP Blade" },
      { label: "Range", value: "345 km" },
      { label: "Airbags", value: "7 Units" },
      { label: "ADAS Level", value: "Level 2" },
    ],
    featured: false,
  },
  {
    name: "MG",
    model: "ZS EV",
    year: 2025,
    type: "SUV",
    rangeKm: 461,
    priceBdt: 4500000,
    image:
      "https://images.unsplash.com/photo-1619405399517-d4d4b52910d1?auto=format&fit=crop&q=80&w=1200",
    acceleration: "8.5s",
    topSpeed: "160km/h",
    description:
      "A practical, no-nonsense family SUV with a traditional design. It boasts a 5-star Euro NCAP safety rating and a large 448-litre boot. Known for its comfortable ride and robust connected car features, it's a solid choice for daily school runs and weekend trips.",
    tech: [
      "MG iSMART Connected Car Tech",
      "Level 2 ADAS",
      "Panoramic Sunroof",
    ],
    highlights: ["Level 2 ADAS Suite", "448L Boot Space", "5-Star NCAP Safety"],
    specs: [
      { label: "Battery", value: "50.3 kWh Lithium-ion" },
      { label: "Range", value: "461 km ARAI Certified" },
      { label: "Boot Space", value: "448 Litres" },
      { label: "Safety Rating", value: "5-Star Euro NCAP" },
    ],
    featured: false,
  },
  {
    name: "BYD",
    model: "Sealion 6",
    year: 2025,
    type: "SUV",
    rangeKm: 550,
    priceBdt: 6745000,
    image:
      "https://images.unsplash.com/photo-1606148664166-7969a4857ef0?auto=format&fit=crop&q=80&w=1200",
    acceleration: "8.5s",
    topSpeed: "180km/h",
    description:
      "While technically a hybrid, this SUV operates as a pure EV in the city and a petrol car on the highway. Given Bangladesh's developing charging network, this is arguably the most practical 'electric' vehicle for families who travel to villages or districts frequently. It eliminates range anxiety entirely.",
    tech: [
      "DM-i Dual Mode Intelligence",
      "Super Hybrid System",
      "Blade Battery",
      "15.6 Rotating Screen",
    ],
    highlights: ["Range-Extender Hybrid", "Pure EV in City", "1000+ km Combined Range"],
    specs: [
      { label: "EV Battery", value: "18.3 kWh LFP Blade" },
      { label: "EV Range", value: "~100 km" },
      { label: "Combined Range", value: "1000+ km" },
      { label: "Display", value: "15.6 Inch Rotating Screen" },
    ],
    featured: false,
  },
  {
    name: "BYD",
    model: "Dolphin",
    year: 2025,
    type: "Hatchback",
    rangeKm: 380,
    priceBdt: 3500000,
    image:
      "https://images.unsplash.com/photo-1579540116012-c56a668210e8?auto=format&fit=crop&q=80&w=1200",
    acceleration: "7.0s",
    topSpeed: "160km/h",
    description:
      "The only brand-new electric hatchback likely to enter the Bangladesh market soon from a major OEM. It is significantly smaller than the Atto 3, making it the ideal city car for navigating tight lanes in Old Dhaka or Dhanmondi. If priced competitively, it would be the most efficient daily commuter EV.",
    tech: [
      "e-Platform 3.0",
      "Blade Battery",
      "12.8 Inch Rotating Screen",
    ],
    highlights: ["Compact City EV", "Tight Lane Friendly", "Efficient Commuter"],
    specs: [
      { label: "Battery Options", value: "44.9 or 60.48 kWh" },
      { label: "Range", value: "340-420 km" },
      { label: "Display", value: "12.8 Inch Rotating Screen" },
      { label: "Use Case", value: "Urban Daily Commute" },
    ],
    featured: false,
  },
];

async function seed() {
  for (const vehicle of seedVehicles) {
    const slug = generateVehicleSlug(vehicle.name, vehicle.model);
    const id = generateVehicleId(vehicle.name, vehicle.model, vehicle.year);

    const payload = {
      name: vehicle.name,
      model: vehicle.model,
      year: vehicle.year,
      type: vehicle.type,
      rangeKm: vehicle.rangeKm,
      priceBdt: vehicle.priceBdt,
      imageUrl: vehicle.image,
      acceleration: vehicle.acceleration,
      topSpeed: vehicle.topSpeed,
      description: vehicle.description,
      tech: vehicle.tech,
      highlights: vehicle.highlights,
      specs: vehicle.specs,
      featured: vehicle.featured,
      id,
      slug,
      updatedAt: new Date().toISOString(),
      createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, "vehicles", id), payload, { merge: true });
    console.log(`Upserted vehicles/${id}`);
  }
}

seed()
  .then(() => {
    console.log("Firestore seed complete.");
  })
  .catch((error) => {
    console.error("Firestore seed failed:", error);
    process.exit(1);
  });
