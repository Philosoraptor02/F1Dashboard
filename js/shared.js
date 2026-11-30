export const FAV_DRIVER_KEY = "favouriteDriver";
export const FAV_TEAM_KEY = "favouriteConstructor";

export const TEAM_COLOR_MAP = {
    mercedes: "var(--team-mercedes)",
    ferrari: "var(--team-ferrari)",
    red_bull: "var(--team-red-bull)",
    mclaren: "var(--team-mclaren)",
    rb: "var(--team-racing-bulls)",
    racing_bulls: "var(--team-racing-bulls)",
    alpine: "var(--team-alpine)",
    haas: "var(--team-haas)",
    audi: "var(--team-audi)",
    sauber: "var(--team-audi)",
    williams: "var(--team-williams)",
    aston_martin: "var(--team-aston-martin)",
    cadillac: "var(--team-cadillac)",
};

export async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
}

export function getSavedItem(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
}

export function initColorblindToggle() {
    const toggleBtn = document.querySelector("#colorblind-toggle");
    if (!toggleBtn) return;

    const isSavedColorblind = localStorage.getItem("colorblindMode") === "true";
    if (isSavedColorblind) {
        document.body.classList.add("colorblind");
        toggleBtn.setAttribute("aria-pressed", "true");
    }

    toggleBtn.addEventListener("click", () => {
        const isActive = document.body.classList.toggle("colorblind");
        toggleBtn.setAttribute("aria-pressed", String(isActive));
        localStorage.setItem("colorblindMode", String(isActive));
    });
}

const FLAG_DIR = "assets/flags/4x3";

const FLAG_CODE_MAP = {
    // Driver and constructor nationalities
    American: "us",
    Argentine: "ar",
    Argentinian: "ar",
    Australian: "au",
    Austrian: "at",
    Belgian: "be",
    Brazilian: "br",
    British: "gb",
    Canadian: "ca",
    Chinese: "cn",
    Danish: "dk",
    Dutch: "nl",
    Finnish: "fi",
    French: "fr",
    German: "de",
    Italian: "it",
    Japanese: "jp",
    Mexican: "mx",
    Monegasque: "mc",
    "New Zealander": "nv", // change to "nz" if you rename nv.svg
    Spanish: "es",
    Swiss: "ch",
    Thai: "th",

    // Circuit hosts
    Australia: "au",
    Austria: "at",
    Azerbaijan: "az",
    Bahrain: "bh",
    Belgium: "be",
    Brazil: "br",
    Canada: "ca",
    China: "cn",
    Hungary: "hu",
    Italy: "it",
    Japan: "jp",
    Malaysia: "my",
    Mexico: "mx",
    Monaco: "mc",
    Netherlands: "nl",
    Qatar: "qa",
    "Saudi Arabia": "sa",
    Singapore: "sg",
    Spain: "es",
    UAE: "ae",
    "United Arab Emirates": "ae",
    UK: "gb",
    "United Kingdom": "gb",
    USA: "us",
    "United States": "us",
};

export function createFlagImg(key) {
    const code = FLAG_CODE_MAP[key];
    if (!code) return null;

    const img = document.createElement("img");
    img.src = `${FLAG_DIR}/${code}.svg`;
    img.alt = `${key} flag`;
    img.className = "flag-icon";
    img.loading = "lazy";
    img.addEventListener("error", () => img.remove());
    return img;
}