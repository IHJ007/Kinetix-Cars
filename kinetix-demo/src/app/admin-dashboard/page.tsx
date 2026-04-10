"use client";

import { type FormEvent, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Plus,
  Settings,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { deleteDoc, doc, getDoc, setDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { db } from "@/lib/firebase.config";
import {
  CATEGORY_ORDER,
  generateVehicleId,
  generateVehicleSlug,
  type Vehicle,
  type VehicleCategory,
} from "@/lib/vehicle-data";
import { subscribeVehicles } from "@/lib/db";
import {
  defaultSiteSettings,
  formatMultiline,
  saveSiteSettings,
  subscribeSiteSettings,
  type SiteSettings,
} from "@/lib/site-settings";

type AdminPanel = "upload" | "settings";

type SpecInput = {
  key: number;
  label: string;
  value: string;
};

type FormState = {
  name: string;
  model: string;
  year: string;
  type: VehicleCategory;
  rangeKm: string;
  priceBdt: string;
  imageUrl: string;
  acceleration: string;
  topSpeed: string;
  description: string;
  techLines: string;
  highlightLines: string;
  featured: boolean;
};

type Feedback = {
  type: "success" | "error";
  message: string;
} | null;

const INPUT_CLASS =
  "w-full bg-zinc-900/70 border border-white/10 rounded-none px-4 py-3 text-sm text-white font-medium placeholder:text-zinc-500 focus:outline-none focus:border-mint transition-colors";

const TEXTAREA_CLASS =
  "w-full min-h-[132px] resize-y bg-zinc-900/70 border border-white/10 rounded-none px-4 py-3 text-sm text-white font-medium placeholder:text-zinc-500 focus:outline-none focus:border-mint transition-colors";

const initialState: FormState = {
  name: "",
  model: "",
  year: "",
  type: "Sedan",
  rangeKm: "",
  priceBdt: "",
  imageUrl: "",
  acceleration: "",
  topSpeed: "",
  description: "",
  techLines: "",
  highlightLines: "",
  featured: false,
};

const initialSpecs: SpecInput[] = [{ key: 1, label: "", value: "" }];

function parseListItems(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function FieldLabel({ children }: { children: string }) {
  return (
    <label className="block text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-2">
      {children}
    </label>
  );
}

export default function AdminDashboardPage() {
  const [panel, setPanel] = useState<AdminPanel>("upload");
  const [form, setForm] = useState<FormState>(initialState);
  const [specs, setSpecs] = useState<SpecInput[]>(initialSpecs);
  const [specCounter, setSpecCounter] = useState(2);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [currentVehicleId, setCurrentVehicleId] = useState<string | null>(null);
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(defaultSiteSettings);
  const [settingsForm, setSettingsForm] = useState<SiteSettings>(defaultSiteSettings);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsFeedback, setSettingsFeedback] = useState<Feedback>(null);

  const parsedYear = Number.parseInt(form.year, 10);
  const hasValidYear = Number.isFinite(parsedYear);

  const slugPreview = useMemo(() => {
    if (!form.name.trim() || !form.model.trim()) return "auto-generated";
    return generateVehicleSlug(form.name, form.model);
  }, [form.name, form.model]);

  const idPreview = useMemo(() => {
    if (!form.name.trim() || !form.model.trim() || !hasValidYear) {
      return "auto-generated";
    }
    return generateVehicleId(form.name, form.model, parsedYear);
  }, [form.name, form.model, hasValidYear, parsedYear]);

  function handleAddSpecRow() {
    setSpecs((current) => [...current, { key: specCounter, label: "", value: "" }]);
    setSpecCounter((value) => value + 1);
  }

  function handleRemoveSpecRow(key: number) {
    setSpecs((current) => {
      if (current.length === 1) return current;
      return current.filter((spec) => spec.key !== key);
    });
  }

  function handleSpecChange(key: number, field: "label" | "value", value: string) {
    setSpecs((current) =>
      current.map((spec) => (spec.key === key ? { ...spec, [field]: value } : spec))
    );
  }

  function resetForm() {
    setForm(initialState);
    setSpecs(initialSpecs);
    setSpecCounter(2);
  }

  useEffect(() => {
    const unsubscribe = subscribeSiteSettings((settings) => {
      setSiteSettings(settings);
      setSettingsForm(settings);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const unsubscribe = subscribeVehicles((vehiclesData) => {
      setVehicles(vehiclesData);
    });

    return unsubscribe;
  }, []);

  function fillFormFromVehicle(vehicle: Vehicle) {
    const vehiclePriceBdt = Number(vehicle.price.replace(/[^0-9]/g, "")) || 0;

    setForm({
      name: vehicle.name,
      model: vehicle.model,
      year: String(vehicle.year),
      type: vehicle.type,
      rangeKm: String(vehicle.range),
      priceBdt: String(vehiclePriceBdt),
      imageUrl: vehicle.image,
      acceleration: vehicle.acceleration,
      topSpeed: vehicle.topSpeed,
      description: vehicle.description,
      techLines: vehicle.tech.join("\n"),
      highlightLines: vehicle.highlights.join("\n"),
      featured: Boolean(vehicle.featured),
    });

    setSpecs(
      vehicle.specs.map((spec, index) => ({
        key: index + 1,
        label: spec.label,
        value: spec.value,
      }))
    );
    setSpecCounter(vehicle.specs.length + 1);
  }

  function clearEditMode() {
    setCurrentVehicleId(null);
    resetForm();
  }

  function handleEditVehicle(vehicle: Vehicle) {
    fillFormFromVehicle(vehicle);
    setCurrentVehicleId(vehicle.id);
    setFeedback({
      type: "success",
      message: `Editing ${vehicle.name} ${vehicle.model}. Save to update or cancel to start fresh.`,
    });
  }

  async function handleDeleteVehicle(vehicleId: string) {
    if (!db) {
      setFeedback({
        type: "error",
        message: "Firebase is not configured. Add env vars to enable delete.",
      });
      return;
    }

    const confirmDelete = window.confirm("Delete this vehicle from Firestore? This cannot be undone.");
    if (!confirmDelete) return;

    try {
      setDeleteLoading(vehicleId);
      await deleteDoc(doc(db, "vehicles", vehicleId));
      if (currentVehicleId === vehicleId) {
        clearEditMode();
      }
      setFeedback({
        type: "success",
        message: `Vehicle ${vehicleId} deleted successfully.`,
      });
    } catch (error) {
      console.error("Delete failed:", error);
      setFeedback({
        type: "error",
        message: "Delete failed. Check Firestore rules and try again.",
      });
    } finally {
      setDeleteLoading(null);
    }
  }

  function updateSettingsField(
    field: keyof SiteSettings,
    value: string | string[]
  ) {
    setSettingsForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSettingsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSettingsFeedback(null);

    if (!db) {
      setSettingsFeedback({
        type: "error",
        message: "Firebase is not configured. Add env vars to enable settings.",
      });
      return;
    }

    try {
      setSettingsSaving(true);
      await saveSiteSettings(settingsForm);
      setSettingsFeedback({
        type: "success",
        message: "Site settings updated in Firestore.",
      });
    } catch (error) {
      console.error("Settings save failed:", error);
      setSettingsFeedback({
        type: "error",
        message: "Failed to save settings. Check Firestore rules and try again.",
      });
    } finally {
      setSettingsSaving(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    if (!db) {
      setFeedback({
        type: "error",
        message: "Firebase is not configured. Add env vars to enable uploads.",
      });
      return;
    }

    const year = Number.parseInt(form.year, 10);
    const rangeKm = Number.parseInt(form.rangeKm, 10);
    const priceBdt = Number.parseInt(form.priceBdt, 10);

    if (!form.name.trim() || !form.model.trim() || !form.description.trim()) {
      setFeedback({
        type: "error",
        message: "Name, model, and description are required.",
      });
      return;
    }

    if (
      !Number.isFinite(year) ||
      !Number.isFinite(rangeKm) ||
      !Number.isFinite(priceBdt) ||
      year < 1900 ||
      rangeKm <= 0 ||
      priceBdt <= 0
    ) {
      setFeedback({
        type: "error",
        message: "Year, range, and price must be valid positive numbers.",
      });
      return;
    }

    const tech = parseListItems(form.techLines);
    const highlights = parseListItems(form.highlightLines);
    const normalizedSpecs = specs
      .map((spec) => ({
        label: spec.label.trim(),
        value: spec.value.trim(),
      }))
      .filter((spec) => spec.label && spec.value);

    if (tech.length === 0 || highlights.length === 0 || normalizedSpecs.length === 0) {
      setFeedback({
        type: "error",
        message: "Tech, highlights, and at least one spec are required.",
      });
      return;
    }

    const slug = generateVehicleSlug(form.name, form.model);
    const id = generateVehicleId(form.name, form.model, year);
    const targetId = currentVehicleId ?? id;
    const now = new Date().toISOString();

    const vehicleRef = doc(db, "vehicles", targetId);

    try {
      setSaving(true);
      const existingSnapshot = await getDoc(vehicleRef);
      const existingData = existingSnapshot.data() as { createdAt?: unknown } | undefined;
      const createdAt =
        typeof existingData?.createdAt === "string" ? existingData.createdAt : now;

      const payload = {
        id: targetId,
        slug,
        name: form.name.trim(),
        model: form.model.trim(),
        year,
        type: form.type,
        category: form.type,
        rangeKm,
        range: rangeKm,
        priceBdt,
        price: `BDT ${priceBdt.toLocaleString("en-US")}`,
        image: form.imageUrl.trim(),
        imageUrl: form.imageUrl.trim(),
        acceleration: form.acceleration.trim(),
        topSpeed: form.topSpeed.trim(),
        description: form.description.trim(),
        tech,
        highlights,
        specs: normalizedSpecs,
        featured: form.featured,
        createdAt,
        updatedAt: now,
      };

      await setDoc(vehicleRef, payload, { merge: true });

      setFeedback({
        type: "success",
        message: existingSnapshot.exists()
          ? `Updated vehicle ${targetId} successfully.`
          : `Created vehicle ${targetId} successfully.`,
      });
      resetForm();
      setCurrentVehicleId(null);
    } catch (error) {
      console.error("Vehicle upload failed:", error);
      setFeedback({
        type: "error",
        message: "Upload failed. Check Firestore rules and try again.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="pt-32 pb-24 bg-black min-h-screen px-4">
      <div className="max-w-7xl mx-auto space-y-10">
        <header>
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white">
            Admin <span className="text-mint border border-mint px-3">Dashboard</span>
          </h1>
          <p className="mt-4 text-zinc-400 font-bold uppercase tracking-widest text-xs">
            Manage vehicles with the same Firestore structure used by the live site.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8">
          <aside className="glass border-white/10 p-4 h-fit">
            <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-500 mb-3">
              Navigation
            </p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setPanel("upload")}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-3 border rounded-none text-sm font-black uppercase tracking-widest transition-colors",
                  panel === "upload"
                    ? "bg-mint text-black border-mint"
                    : "bg-zinc-900/60 text-zinc-300 border-white/10 hover:border-mint hover:text-mint"
                )}
              >
                <UploadCloud className="w-4 h-4" />
                Car Upload
              </button>
              <button
                type="button"
                onClick={() => setPanel("settings")}
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-3 border rounded-none text-sm font-black uppercase tracking-widest transition-colors",
                  panel === "settings"
                    ? "bg-mint text-black border-mint"
                    : "bg-zinc-900/60 text-zinc-300 border-white/10 hover:border-mint hover:text-mint"
                )}
              >
                <Settings className="w-4 h-4" />
                Settings
              </button>
            </div>
          </aside>

          <div className="glass border-white/10 p-5 md:p-8">
            {panel === "upload" ? (
              <form onSubmit={handleSubmit} className="space-y-8">
                {feedback && (
                  <div
                    className={cn(
                      "border px-4 py-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider",
                      feedback.type === "success"
                        ? "border-mint/40 bg-mint/10 text-mint"
                        : "border-red-500/40 bg-red-500/10 text-red-300"
                    )}
                  >
                    {feedback.type === "success" ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <AlertTriangle className="w-4 h-4" />
                    )}
                    {feedback.message}
                  </div>
                )}

                {currentVehicleId ? (
                  <div className="border border-mint/20 bg-mint/5 p-4 text-sm uppercase tracking-widest text-zinc-100">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-black text-mint">Edit mode active</p>
                        <p className="text-xs text-zinc-400">Editing vehicle ID {currentVehicleId}</p>
                      </div>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={clearEditMode}
                        className="border-white/15 text-white rounded-none hover:bg-white/5 hover:text-mint"
                      >
                        Cancel edit
                      </Button>
                    </div>
                  </div>
                ) : null}

                <div className="bg-zinc-900/50 border border-white/10 p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-black uppercase tracking-widest text-white">
                        Uploaded Vehicles
                      </h2>
                      <p className="text-xs uppercase tracking-[0.3em] text-zinc-500 mt-1">
                        Manage vehicles already in Firestore.
                      </p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.3em] text-zinc-500">
                      {vehicles.length} records
                    </span>
                  </div>

                  {vehicles.length === 0 ? (
                    <p className="mt-4 text-zinc-400 text-xs uppercase tracking-widest">
                      No vehicles uploaded yet.
                    </p>
                  ) : (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {vehicles.map((vehicle) => (
                        <div
                          key={vehicle.id}
                          className="border border-white/10 bg-black/60 p-4 flex flex-col justify-between"
                        >
                          <div>
                            <p className="text-[10px] uppercase tracking-widest text-mint font-black">
                              {vehicle.type} • {vehicle.year}
                            </p>
                            <h3 className="mt-2 text-lg font-black uppercase text-white">
                              {vehicle.name} {vehicle.model}
                            </h3>
                            <p className="mt-2 text-sm text-zinc-400 uppercase tracking-widest">
                              {vehicle.price}
                            </p>
                          </div>
                          <div className="mt-4 flex flex-wrap gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              onClick={() => handleEditVehicle(vehicle)}
                              className="border-white/15 text-white rounded-none hover:bg-white/5 hover:text-mint"
                            >
                              Edit
                            </Button>
                            <Button
                              type="button"
                              variant="destructive"
                              disabled={deleteLoading === vehicle.id}
                              onClick={() => handleDeleteVehicle(vehicle.id)}
                              className="rounded-none"
                            >
                              {deleteLoading === vehicle.id ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                              ) : (
                                "Delete"
                              )}
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-zinc-900/50 border border-white/10 p-4">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                      Generated Slug
                    </p>
                    <p className="text-mint font-black text-sm uppercase mt-1">
                      {slugPreview}
                    </p>
                  </div>
                  <div className="bg-zinc-900/50 border border-white/10 p-4">
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">
                      Generated ID
                    </p>
                    <p className="text-white font-black text-sm uppercase mt-1">{idPreview}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel>Name</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      value={form.name}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, name: event.target.value }))
                      }
                      placeholder="Kinetix Prime"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>Model</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      value={form.model}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, model: event.target.value }))
                      }
                      placeholder="Prime S"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>Year</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      type="number"
                      min={1900}
                      value={form.year}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, year: event.target.value }))
                      }
                      placeholder="2026"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>Type</FieldLabel>
                    <select
                      className={INPUT_CLASS}
                      value={form.type}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          type: event.target.value as VehicleCategory,
                        }))
                      }
                    >
                      {CATEGORY_ORDER.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <FieldLabel>Range (KM)</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      type="number"
                      min={1}
                      value={form.rangeKm}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, rangeKm: event.target.value }))
                      }
                      placeholder="520"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>Price (BDT)</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      type="number"
                      min={1}
                      value={form.priceBdt}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, priceBdt: event.target.value }))
                      }
                      placeholder="8500000"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>0-100 KM/H</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      value={form.acceleration}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          acceleration: event.target.value,
                        }))
                      }
                      placeholder="4.2s"
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>Top Speed</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      value={form.topSpeed}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, topSpeed: event.target.value }))
                      }
                      placeholder="220km/h"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <FieldLabel>Vehicle Image URL</FieldLabel>
                    <input
                      className={INPUT_CLASS}
                      type="url"
                      value={form.imageUrl}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, imageUrl: event.target.value }))
                      }
                      placeholder="https://example.com/car-image.jpg"
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <FieldLabel>Description</FieldLabel>
                    <textarea
                      className={TEXTAREA_CLASS}
                      value={form.description}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, description: event.target.value }))
                      }
                      placeholder="A premium long-range sedan built for..."
                      required
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="flex items-center gap-3 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        className="h-4 w-4 accent-[#55e6c1]"
                        checked={form.featured}
                        onChange={(event) =>
                          setForm((current) => ({
                            ...current,
                            featured: event.target.checked,
                          }))
                        }
                      />
                      <span className="text-xs uppercase tracking-widest font-bold text-zinc-300">
                        Mark as featured model
                      </span>
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <FieldLabel>Tech (One Item Per Line)</FieldLabel>
                    <textarea
                      className={TEXTAREA_CLASS}
                      value={form.techLines}
                      onChange={(event) =>
                        setForm((current) => ({ ...current, techLines: event.target.value }))
                      }
                      placeholder={"Solid-State Battery Pack\nAdaptive Cruise Assist"}
                      required
                    />
                  </div>
                  <div>
                    <FieldLabel>Highlights (One Item Per Line)</FieldLabel>
                    <textarea
                      className={TEXTAREA_CLASS}
                      value={form.highlightLines}
                      onChange={(event) =>
                        setForm((current) => ({
                          ...current,
                          highlightLines: event.target.value,
                        }))
                      }
                      placeholder={"AWD Dual Motor\nFast DC Charging"}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <FieldLabel>Specs</FieldLabel>
                    <Button
                      type="button"
                      onClick={handleAddSpecRow}
                      variant="outline"
                      className="border-white/15 text-white rounded-none hover:bg-white/5 hover:text-mint"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Add Spec
                    </Button>
                  </div>
                  <div className="space-y-3">
                    {specs.map((spec) => (
                      <div
                        key={spec.key}
                        className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-3"
                      >
                        <input
                          className={INPUT_CLASS}
                          value={spec.label}
                          onChange={(event) =>
                            handleSpecChange(spec.key, "label", event.target.value)
                          }
                          placeholder="Battery"
                        />
                        <input
                          className={INPUT_CLASS}
                          value={spec.value}
                          onChange={(event) =>
                            handleSpecChange(spec.key, "value", event.target.value)
                          }
                          placeholder="85 kWh"
                        />
                        <Button
                          type="button"
                          variant="outline"
                          className="border-white/15 text-white rounded-none hover:bg-red-500/10 hover:text-red-300"
                          onClick={() => handleRemoveSpecRow(spec.key)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <Button
                    type="submit"
                    disabled={saving}
                    className="bg-mint text-black font-black uppercase tracking-wider rounded-none hover:bg-emerald-400"
                  >
                    {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {saving ? "Saving..." : "Save Vehicle"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={saving}
                    onClick={resetForm}
                    className="border-white/15 text-white rounded-none hover:bg-white/5 hover:text-mint"
                  >
                    Reset Form
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h2 className="text-3xl font-black italic uppercase text-white">Settings</h2>
                    <p className="text-zinc-400 uppercase tracking-widest text-[10px] font-bold mt-2">
                      Update site copy and page sections across the storefront.
                    </p>
                  </div>
                  <div className="border border-white/10 bg-zinc-900/50 px-4 py-3">
                    <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-500">
                      Firestore Status
                    </p>
                    <p className={cn("mt-2 text-sm font-black uppercase tracking-wider", db ? "text-mint" : "text-red-300")}>
                      {db ? "Connected" : "Missing Firebase Configuration"}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 mt-4">
                  <Button
                    type="submit"
                    form="settings-form"
                    disabled={settingsSaving}
                    className="bg-mint text-black font-black uppercase tracking-wider rounded-none hover:bg-emerald-400"
                  >
                    {settingsSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {settingsSaving ? "Saving..." : "Save Settings"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    disabled={settingsSaving}
                    onClick={() => setSettingsForm(siteSettings)}
                    className="border-white/15 text-white rounded-none hover:bg-white/5 hover:text-mint"
                  >
                    Reset Fields
                  </Button>
                </div>

                <form id="settings-form" onSubmit={handleSettingsSubmit} className="space-y-8">
                  {settingsFeedback && (
                    <div
                      className={cn(
                        "border px-4 py-3 flex items-center gap-2 text-sm font-bold uppercase tracking-wider",
                        settingsFeedback.type === "success"
                          ? "border-mint/40 bg-mint/10 text-mint"
                          : "border-red-500/40 bg-red-500/10 text-red-300"
                      )}
                    >
                      {settingsFeedback.type === "success" ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <AlertTriangle className="w-4 h-4" />
                      )}
                      {settingsFeedback.message}
                    </div>
                  )}

                  <section className="grid gap-6 md:grid-cols-2">
                    <div className="bg-zinc-900/50 border border-white/10 p-5">
                      <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Homepage</h3>
                      <div className="space-y-4">
                        <div>
                          <FieldLabel>Hero Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.heroTitle}
                            onChange={(event) =>
                              updateSettingsField("heroTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Hero Accent</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.heroAccent}
                            onChange={(event) =>
                              updateSettingsField("heroAccent", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Hero Description</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.heroDescription}
                            onChange={(event) =>
                              updateSettingsField("heroDescription", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-zinc-900/50 border border-white/10 p-5">
                      <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Inventory & Savings</h3>
                      <div className="space-y-4">
                        <div>
                          <FieldLabel>Inventory Heading</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.inventoryHeading}
                            onChange={(event) =>
                              updateSettingsField("inventoryHeading", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Inventory Caption</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.inventoryCaption}
                            onChange={(event) =>
                              updateSettingsField("inventoryCaption", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Savings Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.savingsTitle}
                            onChange={(event) =>
                              updateSettingsField("savingsTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Savings Subtitle</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.savingsSubtitle}
                            onChange={(event) =>
                              updateSettingsField("savingsSubtitle", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="grid gap-6 md:grid-cols-2">
                    <div className="bg-zinc-900/50 border border-white/10 p-5">
                      <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Charging Page</h3>
                      <div className="space-y-4">
                        <div>
                          <FieldLabel>Section Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.chargingTitle}
                            onChange={(event) =>
                              updateSettingsField("chargingTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Section Subtitle</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.chargingSubtitle}
                            onChange={(event) =>
                              updateSettingsField("chargingSubtitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Dialog Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.chargingDialogTitle}
                            onChange={(event) =>
                              updateSettingsField("chargingDialogTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Dialog Status</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.chargingDialogStatus}
                            onChange={(event) =>
                              updateSettingsField("chargingDialogStatus", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-zinc-900/50 border border-white/10 p-5">
                      <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Store Page</h3>
                      <div className="space-y-4">
                        <div>
                          <FieldLabel>Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.storeTitle}
                            onChange={(event) =>
                              updateSettingsField("storeTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Subtitle</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.storeSubtitle}
                            onChange={(event) =>
                              updateSettingsField("storeSubtitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Status Badge</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.storeStatus}
                            onChange={(event) =>
                              updateSettingsField("storeStatus", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="grid gap-6">
                    <div className="bg-zinc-900/50 border border-white/10 p-5">
                      <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Financing Page</h3>
                      <div className="space-y-4">
                        <div>
                          <FieldLabel>Hero Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.financingTitle}
                            onChange={(event) =>
                              updateSettingsField("financingTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Hero Accent</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.financingAccent}
                            onChange={(event) =>
                              updateSettingsField("financingAccent", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>First Card Copy</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.financingCopy1}
                            onChange={(event) =>
                              updateSettingsField("financingCopy1", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Second Card Copy</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.financingCopy2}
                            onChange={(event) =>
                              updateSettingsField("financingCopy2", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Documentation Lines</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.financingDocs.join("\n")}
                            onChange={(event) =>
                              updateSettingsField("financingDocs", formatMultiline(event.target.value))
                            }
                          />
                        </div>
                      </div>
                    </div>

                    <div className="bg-zinc-900/50 border border-white/10 p-5">
                      <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Support Page</h3>
                      <div className="space-y-4">
                        <div>
                          <FieldLabel>Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportTitle}
                            onChange={(event) =>
                              updateSettingsField("supportTitle", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Accent</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportAccent}
                            onChange={(event) =>
                              updateSettingsField("supportAccent", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Feature 1 Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportFeature1Title}
                            onChange={(event) =>
                              updateSettingsField("supportFeature1Title", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Feature 1 Copy</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.supportFeature1Copy}
                            onChange={(event) =>
                              updateSettingsField("supportFeature1Copy", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Feature 2 Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportFeature2Title}
                            onChange={(event) =>
                              updateSettingsField("supportFeature2Title", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Feature 2 Copy</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.supportFeature2Copy}
                            onChange={(event) =>
                              updateSettingsField("supportFeature2Copy", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Feature 3 Title</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportFeature3Title}
                            onChange={(event) =>
                              updateSettingsField("supportFeature3Title", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Feature 3 Copy</FieldLabel>
                          <textarea
                            className={TEXTAREA_CLASS}
                            value={settingsForm.supportFeature3Copy}
                            onChange={(event) =>
                              updateSettingsField("supportFeature3Copy", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Location</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportAddress}
                            onChange={(event) =>
                              updateSettingsField("supportAddress", event.target.value)
                            }
                          />
                        </div>
                        <div>
                          <FieldLabel>Hotline</FieldLabel>
                          <input
                            className={INPUT_CLASS}
                            value={settingsForm.supportPhone}
                            onChange={(event) =>
                              updateSettingsField("supportPhone", event.target.value)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="bg-zinc-900/50 border border-white/10 p-5">
                    <h3 className="text-xl font-black uppercase tracking-widest mb-4 text-white">Legal Pages</h3>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-4">
                        <FieldLabel>Privacy Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.privacyTitle}
                          onChange={(event) =>
                            updateSettingsField("privacyTitle", event.target.value)
                          }
                        />
                        <FieldLabel>Privacy Section 1 Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.privacySection1Title}
                          onChange={(event) =>
                            updateSettingsField("privacySection1Title", event.target.value)
                          }
                        />
                        <FieldLabel>Privacy Section 1 Copy</FieldLabel>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={settingsForm.privacySection1Copy}
                          onChange={(event) =>
                            updateSettingsField("privacySection1Copy", event.target.value)
                          }
                        />
                        <FieldLabel>Privacy Section 2 Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.privacySection2Title}
                          onChange={(event) =>
                            updateSettingsField("privacySection2Title", event.target.value)
                          }
                        />
                        <FieldLabel>Privacy Section 2 Copy</FieldLabel>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={settingsForm.privacySection2Copy}
                          onChange={(event) =>
                            updateSettingsField("privacySection2Copy", event.target.value)
                          }
                        />
                        <FieldLabel>Privacy Section 3 Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.privacySection3Title}
                          onChange={(event) =>
                            updateSettingsField("privacySection3Title", event.target.value)
                          }
                        />
                        <FieldLabel>Privacy Section 3 Copy</FieldLabel>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={settingsForm.privacySection3Copy}
                          onChange={(event) =>
                            updateSettingsField("privacySection3Copy", event.target.value)
                          }
                        />
                      </div>
                      <div className="space-y-4">
                        <FieldLabel>Terms Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.termsTitle}
                          onChange={(event) =>
                            updateSettingsField("termsTitle", event.target.value)
                          }
                        />
                        <FieldLabel>Terms Section 1 Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.termsSection1Title}
                          onChange={(event) =>
                            updateSettingsField("termsSection1Title", event.target.value)
                          }
                        />
                        <FieldLabel>Terms Section 1 Copy</FieldLabel>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={settingsForm.termsSection1Copy}
                          onChange={(event) =>
                            updateSettingsField("termsSection1Copy", event.target.value)
                          }
                        />
                        <FieldLabel>Terms Section 2 Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.termsSection2Title}
                          onChange={(event) =>
                            updateSettingsField("termsSection2Title", event.target.value)
                          }
                        />
                        <FieldLabel>Terms Section 2 Copy</FieldLabel>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={settingsForm.termsSection2Copy}
                          onChange={(event) =>
                            updateSettingsField("termsSection2Copy", event.target.value)
                          }
                        />
                        <FieldLabel>Terms Section 3 Title</FieldLabel>
                        <input
                          className={INPUT_CLASS}
                          value={settingsForm.termsSection3Title}
                          onChange={(event) =>
                            updateSettingsField("termsSection3Title", event.target.value)
                          }
                        />
                        <FieldLabel>Terms Section 3 Copy</FieldLabel>
                        <textarea
                          className={TEXTAREA_CLASS}
                          value={settingsForm.termsSection3Copy}
                          onChange={(event) =>
                            updateSettingsField("termsSection3Copy", event.target.value)
                          }
                        />
                      </div>
                    </div>
                  </section>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button
                      type="submit"
                      disabled={settingsSaving}
                      className="bg-mint text-black font-black uppercase tracking-wider rounded-none hover:bg-emerald-400"
                    >
                      {settingsSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                      {settingsSaving ? "Saving..." : "Save Settings"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      disabled={settingsSaving}
                      onClick={() => setSettingsForm(siteSettings)}
                      className="border-white/15 text-white rounded-none hover:bg-white/5 hover:text-mint"
                    >
                      Reset Fields
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
