import { useSyncExternalStore } from "react";
import { DARK, LIGHT, STORAGE_KEY } from "./theme-config";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** The theme lives on <html data-theme>. The server always renders the light one. */
export const useIsDark = () =>
  useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === DARK, () => false);

export function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === DARK ? LIGHT : DARK;
  const apply = () => {
    root.dataset.theme = next;
  };
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Storage can be blocked. The theme then lasts until the page is reloaded.
  }
  // Cross-fades the whole page where the browser supports it.
  const canFade = "startViewTransition" in document && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (canFade) document.startViewTransition(apply);
  else apply();
}
