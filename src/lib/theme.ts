export type Theme = "light" | "dark";

/**
 * Runs inline in <head> before first paint. Dark is the default; light is used
 * only if the visitor has chosen it with the toggle. Prevents a flash.
 */
export const themeInitScript = `(function(){try{document.documentElement.dataset.theme=localStorage.getItem('theme')==='light'?'light':'dark'}catch(e){}})()`;
