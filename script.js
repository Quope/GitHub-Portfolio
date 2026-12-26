function setLanguage(lang) {
    localStorage.setItem("lang", lang);

    fetch(`./lang/${lang}.json`)
        .then(res => res.json())
        .then(data => {
            document.querySelectorAll("[data-i18n]").forEach(el => {
                const key = el.getAttribute("data-i18n");
                if (data[key]) {
                    el.innerHTML = data[key];
                }

                if (data[key + ".href"]) {
                    if (el.tagName === "IFRAME") {
                        el.src = data[key + ".href"];
                        } else {
                        el.href = data[key + ".href"];
                        }
                    }
                });
    })
    .catch(err => console.error("Erreur de chargement langue :", err));
}

document.addEventListener("DOMContentLoaded", () => {
    const savedLang = localStorage.getItem("lang") || "en";
    setLanguage(savedLang);
});


// =========================
// IMAGE LIGHTBOX
// =========================

// Création de la fenêtre d'affichage
const lightbox = document.createElement("div");
lightbox.classList.add("image-lightbox");

lightbox.innerHTML = `
    <button class="close-lightbox" aria-label="Close">&times;</button>
    <img src="" alt="Image agrandie">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".close-lightbox");

// Récupération de toutes les captures d'écran
const portfolioImages = document.querySelectorAll(".shots img");

// Ouverture au clic sur une image
portfolioImages.forEach(image => {
    image.addEventListener("click", () => {

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });
});

// Fermeture de la fenêtre
function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
}

// Clic sur la croix
closeButton.addEventListener("click", closeLightbox);

// Clic sur le fond sombre
lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Fermeture avec Echap
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});
