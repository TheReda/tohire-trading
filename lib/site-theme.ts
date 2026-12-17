export const themeKey = "tohire-theme";
export const themeBoot = `try { if (localStorage.getItem(${JSON.stringify(themeKey)}) === "dark") document.documentElement.dataset.theme = "dark"; } catch {}`;
