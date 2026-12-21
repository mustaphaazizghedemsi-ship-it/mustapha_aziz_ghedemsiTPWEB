// ===== 1. Mode sombre / clair (mémorisé dans localStorage) =====
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeToggle.textContent = isDark ? "☀️" : "🌙";
}

applyTheme(localStorage.getItem("cv-theme") === "dark");

themeToggle.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark");
    applyTheme(isDark);
    localStorage.setItem("cv-theme", isDark ? "dark" : "light");
});

// ===== 2. Bouton « retour en haut » =====
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
    backToTop.classList.toggle("visible", window.scrollY > 300);
});

backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== 3. Affichage animé des compétences =====
// Les barres se remplissent quand la section devient visible.
const skillsSection = document.getElementById("competences");
const skillFills = document.querySelectorAll(".skill-fill");

function fillSkills() {
    skillFills.forEach(function (fill) {
        fill.style.width = fill.dataset.level + "%";
    });
}

const skillsObserver = new IntersectionObserver(function (entries) {
    if (entries[0].isIntersecting) {
        fillSkills();
        skillsObserver.disconnect();
    }
}, { threshold: 0.3 });

skillsObserver.observe(skillsSection);

// ===== 4. Validation du formulaire de contact =====
const contactForm = document.getElementById("contact-form");
const successMessage = document.getElementById("contact-success");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Affiche (ou efface) le message d'erreur d'un champ
function setError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    input.classList.toggle("invalid", message !== "");
}

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    successMessage.textContent = "";

    const nameInput = document.getElementById("contact-name");
    const emailInput = document.getElementById("contact-email");
    const messageInput = document.getElementById("contact-message");
    let isValid = true;

    if (nameInput.value.trim().length < 2) {
        setError(nameInput, "Veuillez saisir votre nom (2 caractères minimum).");
        isValid = false;
    } else {
        setError(nameInput, "");
    }

    if (!emailPattern.test(emailInput.value.trim())) {
        setError(emailInput, "Veuillez saisir une adresse e-mail valide.");
        isValid = false;
    } else {
        setError(emailInput, "");
    }

    if (messageInput.value.trim().length < 10) {
        setError(messageInput, "Le message doit contenir au moins 10 caractères.");
        isValid = false;
    } else {
        setError(messageInput, "");
    }

    if (isValid) {
        successMessage.textContent = "Merci " + nameInput.value.trim() + ", votre message a bien été envoyé !";
        contactForm.reset();
    }
});
