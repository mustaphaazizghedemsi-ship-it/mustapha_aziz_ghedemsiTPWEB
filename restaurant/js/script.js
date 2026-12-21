// ===== Menu hamburger (ouverture / fermeture) =====
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

function setMenuOpen(isOpen) {
    navMenu.classList.toggle("open", isOpen);
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
}

menuToggle.addEventListener("click", function () {
    setMenuOpen(!navMenu.classList.contains("open"));
});

// Fermer le menu après un clic sur un lien (mobile)
navMenu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        setMenuOpen(false);
    });
});

// ===== Validation du formulaire de réservation =====
const reservationForm = document.getElementById("reservation-form");
const nameInput = document.getElementById("res-name");
const dateInput = document.getElementById("res-date");
const peopleInput = document.getElementById("res-people");
const successMessage = document.getElementById("res-success");

// Date du jour au format AAAA-MM-JJ (heure locale) pour bloquer les dates passées
function todayIso() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return now.getFullYear() + "-" + month + "-" + day;
}

dateInput.min = todayIso();

function setError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    input.classList.toggle("invalid", message !== "");
}

reservationForm.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.textContent = "";
    let isValid = true;

    // Nom : au moins 2 lettres
    const name = nameInput.value.trim();
    if (name.length < 2) {
        setError(nameInput, "Veuillez indiquer votre nom (2 caractères minimum).");
        isValid = false;
    } else {
        setError(nameInput, "");
    }

    // Date : obligatoire et pas dans le passé
    if (dateInput.value === "") {
        setError(dateInput, "Veuillez choisir une date.");
        isValid = false;
    } else if (dateInput.value < todayIso()) {
        setError(dateInput, "La date ne peut pas être dans le passé.");
        isValid = false;
    } else {
        setError(dateInput, "");
    }

    // Nombre de personnes : entier entre 1 et 12
    const people = Number(peopleInput.value);
    if (peopleInput.value === "" || !Number.isInteger(people) || people < 1 || people > 12) {
        setError(peopleInput, "Indiquez un nombre de personnes entre 1 et 12.");
        isValid = false;
    } else {
        setError(peopleInput, "");
    }

    if (isValid) {
        const formattedDate = new Date(dateInput.value + "T00:00").toLocaleDateString("fr-FR");
        successMessage.textContent = "Merci " + name + " ! Table réservée pour " + people +
            " personne(s) le " + formattedDate + ".";
        reservationForm.reset();
    }
});
