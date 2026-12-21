// ===== Définition des catégories =====
// Pour longueur, masse et devises : chaque unité a un facteur vers une unité de référence
// (mètre, kilogramme, dinar tunisien). La température utilise des formules.
const categories = {
    longueur: {
        title: "Longueur",
        units: {
            mm: { label: "Millimètre (mm)", factor: 0.001 },
            cm: { label: "Centimètre (cm)", factor: 0.01 },
            m: { label: "Mètre (m)", factor: 1 },
            km: { label: "Kilomètre (km)", factor: 1000 },
            in: { label: "Pouce (in)", factor: 0.0254 },
            ft: { label: "Pied (ft)", factor: 0.3048 },
            mi: { label: "Mile (mi)", factor: 1609.344 }
        },
        defaults: ["m", "km"]
    },
    masse: {
        title: "Masse",
        units: {
            mg: { label: "Milligramme (mg)", factor: 0.000001 },
            g: { label: "Gramme (g)", factor: 0.001 },
            kg: { label: "Kilogramme (kg)", factor: 1 },
            t: { label: "Tonne (t)", factor: 1000 },
            lb: { label: "Livre (lb)", factor: 0.45359237 },
            oz: { label: "Once (oz)", factor: 0.028349523125 }
        },
        defaults: ["kg", "lb"]
    },
    temperature: {
        title: "Température",
        units: {
            C: { label: "Celsius (°C)", symbol: "°C" },
            F: { label: "Fahrenheit (°F)", symbol: "°F" },
            K: { label: "Kelvin (K)", symbol: "K" }
        },
        defaults: ["C", "F"]
    },
    devise: {
        title: "Devises",
        // Taux indicatifs : valeur de 1 unité en dinars tunisiens (TND)
        units: {
            TND: { label: "Dinar tunisien (TND)", factor: 1 },
            EUR: { label: "Euro (EUR)", factor: 3.40 },
            USD: { label: "Dollar US (USD)", factor: 3.10 },
            GBP: { label: "Livre sterling (GBP)", factor: 3.95 },
            MAD: { label: "Dirham marocain (MAD)", factor: 0.31 }
        },
        defaults: ["TND", "EUR"]
    }
};

// ===== Éléments du DOM =====
const categoryButtons = document.querySelectorAll(".category-btn");
const panelTitle = document.getElementById("panel-title");
const valueInput = document.getElementById("input-value");
const fromSelect = document.getElementById("from-unit");
const toSelect = document.getElementById("to-unit");
const swapButton = document.getElementById("swap-btn");
const resultOutput = document.getElementById("result");
const errorMessage = document.getElementById("error-message");
const rateNote = document.getElementById("rate-note");

let currentCategory = "longueur";

// ===== Conversions =====
function toCelsius(value, unit) {
    if (unit === "F") return (value - 32) * 5 / 9;
    if (unit === "K") return value - 273.15;
    return value;
}

function fromCelsius(value, unit) {
    if (unit === "F") return value * 9 / 5 + 32;
    if (unit === "K") return value + 273.15;
    return value;
}

function convert(value, from, to) {
    if (currentCategory === "temperature") {
        return fromCelsius(toCelsius(value, from), to);
    }
    const units = categories[currentCategory].units;
    return value * units[from].factor / units[to].factor;
}

// Arrondi lisible : 2 décimales pour les devises, jusqu'à 4 sinon
function formatNumber(number) {
    const maxDigits = currentCategory === "devise" ? 2 : 4;
    const minDigits = currentCategory === "devise" ? 2 : 0;
    return number.toLocaleString("fr-FR", {
        minimumFractionDigits: minDigits,
        maximumFractionDigits: maxDigits
    });
}

// Symbole affiché d'une unité (°C au lieu de C, sinon la clé)
function unitSymbol(key) {
    return categories[currentCategory].units[key].symbol || key;
}

// Lecture de la valeur : accepte la virgule comme séparateur décimal
function parseValue(rawValue) {
    const cleaned = rawValue.trim().replace(",", ".");
    if (cleaned === "") {
        return { error: "Veuillez saisir une valeur." };
    }
    // Number() rejette « 12abc », contrairement à parseFloat()
    const number = Number(cleaned);
    if (!Number.isFinite(number)) {
        return { error: "« " + rawValue.trim() + " » n'est pas un nombre valide." };
    }
    return { value: number };
}

// ===== Mise à jour de l'interface =====
function showError(message) {
    errorMessage.textContent = message;
    valueInput.classList.add("invalid");
    resultOutput.textContent = "—";
    rateNote.textContent = "";
}

function updateResult() {
    const parsed = parseValue(valueInput.value);

    if (parsed.error) {
        showError(parsed.error);
        return;
    }

    // Température sous le zéro absolu : impossible physiquement
    if (currentCategory === "temperature" && toCelsius(parsed.value, fromSelect.value) < -273.15) {
        showError("Température inférieure au zéro absolu (-273,15 °C).");
        return;
    }

    errorMessage.textContent = "";
    valueInput.classList.remove("invalid");

    const result = convert(parsed.value, fromSelect.value, toSelect.value);
    resultOutput.textContent = formatNumber(parsed.value) + " " + unitSymbol(fromSelect.value) +
        " = " + formatNumber(result) + " " + unitSymbol(toSelect.value);

    if (currentCategory === "devise") {
        rateNote.textContent = "1 " + fromSelect.value + " = " +
            convert(1, fromSelect.value, toSelect.value).toLocaleString("fr-FR", { maximumFractionDigits: 4 }) + " " + toSelect.value + " (taux indicatif)";
    } else {
        rateNote.textContent = "";
    }
}

function fillSelect(select, units, selectedKey) {
    select.innerHTML = "";
    Object.keys(units).forEach(function (key) {
        const option = document.createElement("option");
        option.value = key;
        option.textContent = units[key].label;
        option.selected = key === selectedKey;
        select.appendChild(option);
    });
}

function setCategory(categoryKey) {
    currentCategory = categoryKey;
    const category = categories[categoryKey];
    panelTitle.textContent = category.title;
    fillSelect(fromSelect, category.units, category.defaults[0]);
    fillSelect(toSelect, category.units, category.defaults[1]);

    categoryButtons.forEach(function (button) {
        button.classList.toggle("active", button.dataset.category === categoryKey);
    });
    updateResult();
}

// ===== Événements =====
categoryButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        setCategory(button.dataset.category);
    });
});

valueInput.addEventListener("input", updateResult);
fromSelect.addEventListener("change", updateResult);
toSelect.addEventListener("change", updateResult);

swapButton.addEventListener("click", function () {
    const previousFrom = fromSelect.value;
    fromSelect.value = toSelect.value;
    toSelect.value = previousFrom;
    updateResult();
});

setCategory(currentCategory);
