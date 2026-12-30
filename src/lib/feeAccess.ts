export type FeeJenjangSlug = "daycare" | "playgroup" | "tk-a" | "tk-b";

const STORAGE_KEY = "latansa_fee_unlocked_jenjang";

export const VALID_FEE_JENJANG: readonly FeeJenjangSlug[] = [
  "daycare",
  "playgroup",
  "tk-a",
  "tk-b",
] as const;

export function isValidFeeJenjang(value: string): value is FeeJenjangSlug {
  return (VALID_FEE_JENJANG as readonly string[]).includes(value);
}

/**
 * Grants access strictly to one specific jenjang fee page in the current browser tab.
 * Overwriting the single key ensures opening e.g. TK A does NOT unlock Daycare.
 */
export function unlockFeePage(jenjang: FeeJenjangSlug): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, jenjang);
  } catch {
    // Ignore storage errors in restricted private browsing modes
  }
}

export function hasFeePageAccess(jenjang: FeeJenjangSlug): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(STORAGE_KEY) === jenjang;
  } catch {
    return false;
  }
}
