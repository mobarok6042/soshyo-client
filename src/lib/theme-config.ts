export const LIGHT = "soshyo";
export const DARK = "soshyo-dark";
export const STORAGE_KEY = "theme";

/** Runs in <head> before the first paint, so a saved dark theme never flashes white. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${STORAGE_KEY}")==="${DARK}")document.documentElement.dataset.theme="${DARK}"}catch(e){}`;
