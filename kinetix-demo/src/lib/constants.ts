// Dhaka charging stations data (hardcoded for demo - would come from Firebase in production)
export const DHAKA_CHARGING_STATIONS = [
  { area: "Gulshan", stations: 24, coverage: "Excellent" },
  { area: "Dhanmondi", stations: 18, coverage: "Good" },
  { area: "Purbachal", stations: 12, coverage: "Developing" },
  { area: "Banani", stations: 15, coverage: "Good" },
  { area: "Motijheel", stations: 20, coverage: "Excellent" }
];

// Savings calculation constants
export const SAVINGS_CONSTANTS = {
  AVERAGE_PETROL_PRICE_PER_LITER: 115, // BDT
  AVERAGE_MILEAGE_PER_LITER: 12, // km/L
  ELECTRICITY_COST_PER_KWH: 8, // BDT
  EV_EFFICIENCY_KWH_PER_100KM: 15 // kWh/100km
};

// Vehicle types based on Kinetix PRD
export const VEHICLE_TYPES = [
  { id: "prime", name: "Kinetix Prime", type: "Sedan" },
  { id: "x", name: "Kinetix X", type: "SUV" },
  { id: "city", name: "Kinetix City", type: "Hatchback" }
];
