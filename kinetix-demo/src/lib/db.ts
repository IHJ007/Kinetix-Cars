import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "./firebase.config";
import {
  CATEGORY_ORDER,
  FALLBACK_VEHICLES,
  type Vehicle,
  normalizeVehicleRecord,
} from "./vehicle-data";

const CATEGORY_INDEX = Object.fromEntries(
  CATEGORY_ORDER.map((category, index) => [category, index])
) as Record<(typeof CATEGORY_ORDER)[number], number>;

function sortVehicles(vehicles: Vehicle[]): Vehicle[] {
  return [...vehicles].sort((a, b) => {
    const categoryCompare = CATEGORY_INDEX[a.type] - CATEGORY_INDEX[b.type];
    if (categoryCompare !== 0) return categoryCompare;
    return a.name.localeCompare(b.name);
  });
}

function normalizeVehiclesSnapshot(
  docs: Array<{ id: string; data: () => Record<string, unknown> }>
): Vehicle[] {
  const vehicles = docs
    .map((docSnapshot) => normalizeVehicleRecord(docSnapshot.data(), docSnapshot.id))
    .filter((vehicle): vehicle is Vehicle => vehicle !== null);

  return vehicles.length > 0 ? sortVehicles(vehicles) : FALLBACK_VEHICLES;
}

export async function getVehicles(): Promise<Vehicle[]> {
  if (!db) return FALLBACK_VEHICLES;

  try {
    const vehiclesRef = collection(db, "vehicles");
    const snapshot = await getDocs(vehiclesRef);
    return normalizeVehiclesSnapshot(
      snapshot.docs as Array<{ id: string; data: () => Record<string, unknown> }>
    );
  } catch (error) {
    console.error("Error fetching vehicles:", error);
    return FALLBACK_VEHICLES;
  }
}

export async function getFeaturedVehicles(limitCount = 3): Promise<Vehicle[]> {
  const vehicles = await getVehicles();
  const featured = vehicles.filter((vehicle) => vehicle.featured);
  const source = featured.length > 0 ? featured : vehicles;
  return source.slice(0, limitCount);
}

export async function getVehicleById(id: string): Promise<Vehicle | null> {
  if (!db) {
    return FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null;
  }

  try {
    const snapshot = await getDoc(doc(db, "vehicles", id));
    if (!snapshot.exists()) {
      return FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null;
    }

    return (
      normalizeVehicleRecord(
        snapshot.data() as Record<string, unknown>,
        snapshot.id
      ) ??
      FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ??
      null
    );
  } catch (error) {
    console.error("Error fetching vehicle by ID:", error);
    return FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null;
  }
}

export function subscribeVehicles(
  callback: (vehicles: Vehicle[]) => void
): Unsubscribe {
  if (!db) {
    callback(FALLBACK_VEHICLES);
    return () => undefined;
  }

  const vehiclesRef = collection(db, "vehicles");
  return onSnapshot(
    vehiclesRef,
    (snapshot) => {
      callback(
        normalizeVehiclesSnapshot(
          snapshot.docs as Array<{ id: string; data: () => Record<string, unknown> }>
        )
      );
    },
    (error) => {
      console.error("Realtime vehicles subscription error:", error);
      callback(FALLBACK_VEHICLES);
    }
  );
}

export function subscribeFeaturedVehicles(
  callback: (vehicles: Vehicle[]) => void,
  limitCount = 3
): Unsubscribe {
  if (!db) {
    callback(FALLBACK_VEHICLES.slice(0, limitCount));
    return () => undefined;
  }

  const featuredQuery = query(
    collection(db, "vehicles"),
    where("featured", "==", true)
  );

  return onSnapshot(
    featuredQuery,
    (snapshot) => {
      const normalized = normalizeVehiclesSnapshot(
        snapshot.docs as Array<{ id: string; data: () => Record<string, unknown> }>
      );
      const source = normalized.length > 0 ? normalized : FALLBACK_VEHICLES;
      callback(source.slice(0, limitCount));
    },
    (error) => {
      console.error("Realtime featured vehicles subscription error:", error);
      callback(FALLBACK_VEHICLES.slice(0, limitCount));
    }
  );
}

export function subscribeVehicleById(
  id: string,
  callback: (vehicle: Vehicle | null) => void
): Unsubscribe {
  if (!db) {
    callback(FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null);
    return () => undefined;
  }

  const vehicleRef = doc(db, "vehicles", id);
  return onSnapshot(
    vehicleRef,
    (snapshot) => {
      if (!snapshot.exists()) {
        callback(FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null);
        return;
      }

      callback(
        normalizeVehicleRecord(
          snapshot.data() as Record<string, unknown>,
          snapshot.id
        ) ??
          FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ??
          null
      );
    },
    (error) => {
      console.error("Realtime vehicle by ID subscription error:", error);
      callback(FALLBACK_VEHICLES.find((vehicle) => vehicle.id === id) ?? null);
    }
  );
}

