function setLanguage(language) {

    localStorage.setItem("nellyLanguage", language);

    document.documentElement.lang = language;

    // Translate page content
    document.querySelectorAll("[data-en][data-ms]")
        .forEach(function(element) {

            element.textContent =
                element.getAttribute("data-" + language);

        });

    // Highlight selected language
    document.querySelectorAll(".language-btn")
        .forEach(function(button) {

            const selected =
                button.dataset.language === language;

            button.classList.toggle(
                "language-active", selected
            );

            button.setAttribute(
                "aria-pressed", String(selected)
            );

        });

    // Translate navigation
    const translations = {

        en: {
            "index.html": "Home",
            "biodata.html": "Biodata",
            "experience.html": "Experience",
            "education.html": "Education",
            "family.html": "Family",
            "gallery.html": "Gallery",
            "playlist.html": "Playlist ♫"
        },

        ms: {
            "index.html": "Utama",
            "biodata.html": "Biodata",
            "experience.html": "Pengalaman",
            "education.html": "Pendidikan",
            "family.html": "Keluarga",
            "gallery.html": "Galeri",
            "playlist.html": "Senarai Lagu ♫"
        }

    };

    document.querySelectorAll("nav a")
        .forEach(function(link) {

            const page = link.getAttribute("href");

            if (translations[language][page]) {

                link.textContent =
                    translations[language][page];

            }

        });

    // Translate Back to Top button
    const topButton =
        document.querySelector(".floating-back-top");

    if (topButton) {

        topButton.textContent =
            language === "ms"
            ? "↑ ATAS ♡"
            : "↑ TOP ♡";

        topButton.setAttribute(
            "aria-label",
            language === "ms"
            ? "Kembali ke atas"
            : "Back to top"
        );

    }

}

// Load saved language
document.addEventListener("DOMContentLoaded", function() {

    const savedLanguage =
        localStorage.getItem("nellyLanguage") || "en";

    setLanguage(savedLanguage === "ms" ? "ms" : "en");

});