// Welke tiers zijn er?
export type UserTier = "free" | "pro" | "ultra";

// 👉 HIER regel jij wat jij nu bent tijdens testen
const DEV_TIER: UserTier = "ultra"; 
// verander naar "free" of "pro" om te checken hoe de app reageert

export function getUserTier(): UserTier {
  return DEV_TIER;
}

// Handige helpers
export function hasProFeatures(tier: UserTier) {
  return tier === "pro" || tier === "ultra";
}

export function hasUltraFeatures(tier: UserTier) {
  return tier === "ultra";
}

// Voor oude code die misschien nog isProUser gebruikt:
export function isProUser() {
  return hasProFeatures(getUserTier());
}
