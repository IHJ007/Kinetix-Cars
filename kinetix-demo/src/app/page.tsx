"use client";

import { Hero } from "@/components/sections/hero";
import { InventoryGrid } from "@/components/sections/inventory-grid";
import { ChargingMap } from "@/components/sections/charging-map";
import { SavingsCalculator } from "@/components/sections/savings-calculator";
import { useSiteSettings } from "@/lib/site-settings";

export default function Home() {
  const settings = useSiteSettings();

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <Hero
        title={settings.heroTitle}
        accent={settings.heroAccent}
        description={settings.heroDescription}
      />

      {/* Inventory Grid Section */}
      <InventoryGrid
        heading={settings.inventoryHeading}
        caption={settings.inventoryCaption}
      />

      {/* Charging Map / Infrastructure Section */}
      <ChargingMap
        title={settings.chargingTitle}
        subtitle={settings.chargingSubtitle}
        dialogTitle={settings.chargingDialogTitle}
        dialogStatus={settings.chargingDialogStatus}
      />

      {/* Savings Calculator Section */}
      <SavingsCalculator
        title={settings.savingsTitle}
        subtitle={settings.savingsSubtitle}
      />
    </div>
  );
}
