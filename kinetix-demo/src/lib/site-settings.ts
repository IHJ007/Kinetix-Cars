import { useEffect, useState } from "react";
import { doc, getDoc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "./firebase.config";

export type SiteSettings = {
  heroTitle: string;
  heroAccent: string;
  heroDescription: string;
  inventoryHeading: string;
  inventoryCaption: string;
  savingsTitle: string;
  savingsSubtitle: string;
  chargingTitle: string;
  chargingSubtitle: string;
  chargingDialogTitle: string;
  chargingDialogStatus: string;
  storeTitle: string;
  storeSubtitle: string;
  storeStatus: string;
  financingTitle: string;
  financingAccent: string;
  financingCopy1: string;
  financingCopy2: string;
  financingDocs: string[];
  supportTitle: string;
  supportAccent: string;
  supportFeature1Title: string;
  supportFeature1Copy: string;
  supportFeature2Title: string;
  supportFeature2Copy: string;
  supportFeature3Title: string;
  supportFeature3Copy: string;
  supportAddress: string;
  supportPhone: string;
  privacyTitle: string;
  privacySection1Title: string;
  privacySection1Copy: string;
  privacySection2Title: string;
  privacySection2Copy: string;
  privacySection3Title: string;
  privacySection3Copy: string;
  termsTitle: string;
  termsSection1Title: string;
  termsSection1Copy: string;
  termsSection2Title: string;
  termsSection2Copy: string;
  termsSection3Title: string;
  termsSection3Copy: string;
};

export const defaultSiteSettings: SiteSettings = {
  heroTitle: "DRIVE THE",
  heroAccent: "FUTURE",
  heroDescription:
    "Authorized retailer of world-class electric vehicles. Premium imports, local warranty, and nationwide charging support.",
  inventoryHeading: "The Lineup",
  inventoryCaption: "Available now in Dhaka showroom.",
  savingsTitle: "Energy Revolution",
  savingsSubtitle:
    "Stop burning money on fossil fuels. Join the Kinetix ecosystem and save up to 80% on monthly running costs.",
  chargingTitle: "Dhaka Infrastructure",
  chargingSubtitle: "We are building the backbone of electric mobility in Bangladesh.",
  chargingDialogTitle: "Kinetix Network: Dhaka",
  chargingDialogStatus: "Interactive Grid Map Loading...",
  storeTitle: "The Vault",
  storeSubtitle: "Premium accessories and exclusive Kinetix gear.",
  storeStatus: "Coming Q3 2026",
  financingTitle: "Drive Now",
  financingAccent: "Pay Later",
  financingCopy1:
    "We partner with leading banks in Bangladesh to offer exclusive interest rates for electric vehicles. Get approved in as little as 24 hours with minimal documentation.",
  financingCopy2:
    "Benefit from government-backed \"Green Energy\" loan schemes with reduced processing fees and flexible tenure options up to 7 years.",
  financingDocs: [
    "NID / Passport Copy",
    "Last 6 Months Bank Statement",
    "Salary Certificate / Trade License",
    "Utility Bill Copy (Current Address)",
  ],
  supportTitle: "Always",
  supportAccent: "By Your Side",
  supportFeature1Title: "Authorized Service",
  supportFeature1Copy:
    "Our Banani service center is equipped with the latest diagnostic tools specifically for electric drivetrains and battery management systems.",
  supportFeature2Title: "Warranty Support",
  supportFeature2Copy:
    "We manage all factory warranty claims locally, ensuring you don't have to deal with international manufacturers directly.",
  supportFeature3Title: "24/7 Roadside",
  supportFeature3Copy:
    "Exclusive 24/7 roadside assistance for Kinetix owners within Dhaka metropolitan area. Flat tire or low battery? We're a call away.",
  supportAddress: "Plot 45, Road 27, Banani, Dhaka",
  supportPhone: "+880 17XX-XXXXXX",
  privacyTitle: "Privacy Policy",
  privacySection1Title: "Our Commitment",
  privacySection1Copy:
    "Hey there. We're Kinetix, and we take your privacy as seriously as we take our 0-100 times. We don't sell your data, we don't play games with your personal info, and we're always transparent about what we collect.",
  privacySection2Title: "What We Track",
  privacySection2Copy:
    "When you're driving a Kinetix, the car generates data to keep you safe and your battery healthy. This includes things like your location (to find charging stations) and vehicle diagnostics (to make sure everything is running smoothly). We use this to make your experience better, not to keep tabs on you.",
  privacySection3Title: "Your Control",
  privacySection3Copy:
    "You own your data. Period. You can request to delete your account or download your information at any time through our app. We're here to build trust, not a database of your habits.",
  termsTitle: "Terms of Service",
  termsSection1Title: "The Ground Rules",
  termsSection1Copy:
    "By using our site or driving our cars, you're agreeing to play fair. This means no hacking our software, no using our designs for your own gain, and respecting the tech we've spent years building for the roads of Bangladesh.",
  termsSection2Title: "Ownership & Responsibility",
  termsSection2Copy:
    "Once you buy a Kinetix, it's yours. But the software inside remains the intellectual property of Kinetix EV. We provide regular updates to keep your ride fresh, and we expect you to keep your vehicle's software up to date for safety and performance.",
  termsSection3Title: "No Nonsense",
  termsSection3Copy:
    "We've kept these terms short and readable because we value your time. If we make big changes, we'll let you know. If you have questions, reach out to our Banani showroom team. Let's build a better, cleaner future together.",
};

const settingsDoc = db ? doc(db, "siteSettings", "main") : null;

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!settingsDoc) return defaultSiteSettings;

  const snapshot = await getDoc(settingsDoc);
  if (!snapshot.exists()) return defaultSiteSettings;

  return { ...defaultSiteSettings, ...(snapshot.data() as Partial<SiteSettings>) };
}

export function subscribeSiteSettings(
  callback: (settings: SiteSettings) => void
): () => void {
  if (!settingsDoc) {
    callback(defaultSiteSettings);
    return () => undefined;
  }

  const unsubscribe = onSnapshot(settingsDoc, (snapshot) => {
    const data = snapshot.exists()
      ? { ...defaultSiteSettings, ...(snapshot.data() as Partial<SiteSettings>) }
      : defaultSiteSettings;
    callback(data);
  });

  return unsubscribe;
}

export async function saveSiteSettings(settings: Partial<SiteSettings>) {
  if (!settingsDoc) throw new Error("Firestore is not configured.");
  await setDoc(settingsDoc, settings, { merge: true });
}

export function useSiteSettings() {
  const [settings, setSettings] = useState<SiteSettings>(defaultSiteSettings);

  useEffect(() => {
    const unsubscribe = subscribeSiteSettings(setSettings);
    return unsubscribe;
  }, []);

  return settings;
}

export function formatMultiline(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}
