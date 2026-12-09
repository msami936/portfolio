export type Theme = "light" | "dark";

/**
 * Runs inline in <head> before first paint: applies the saved theme, or the
 * system preference if the visitor has never chosen one. Prevents a flash.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}d.dataset.theme=t}catch(e){}})()`;
