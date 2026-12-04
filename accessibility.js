
// =====================================
// SHARED WEBSITE ACCESSIBILITY SETTINGS
// NELLY'S WORLD
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const root = document.documentElement;

    const defaults = {

        large: false,

        contrast: false,

        text: false,

        motion: window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

    };

    let settings = { ...defaults };


    // =====================================
    // LOAD SAVED SETTINGS
    // =====================================

    try {

        const saved = localStorage.getItem(
            "nellyAccessibility"
        );

        if (saved) {

            settings = {
                ...defaults,
                ...JSON.parse(saved)
            };

        }

    } catch (error) {

        console.warn(
            "Accessibility settings unavailable."
        );

    }


    // =====================================
    // AUTOMATICALLY CREATE TOOLBAR
    // =====================================

    function createAccessibilityToolbar() {

        // Prevent duplicate toolbars

        if (document.querySelector(
            ".accessibility-toolbar"
        )) return;


        const navigation =
            document.querySelector("nav");

        if (!navigation) return;


        const toolbar =
            document.createElement("section");

        toolbar.className =
            "accessibility-toolbar";

        toolbar.setAttribute(
            "aria-label",
            "Accessibility settings"
        );


        toolbar.innerHTML = `

            <p class="accessibility-heading">

                ✦ ACCESSIBILITY SETTINGS ✦

            </p>

            <div class="accessibility-options">

                <button type="button"
                        data-access="large"
                        aria-pressed="false">

                    A+ Text

                </button>

                <button type="button"
                        data-access="contrast"
                        aria-pressed="false">

                    ◐ Contrast

                </button>

                <button type="button"
                        data-access="text"
                        aria-pressed="false">

                    ▤ Text Only

                </button>

                <button type="button"
                        data-access="motion"
                        aria-pressed="false">

                    Ⅱ Reduce Motion

                </button>

                <button type="button"
                        data-access="reset">

                    ↻ Reset

                </button>

            </div>

            <a href="https://www.w3.org/WAI/people-use-web/tools-techniques/"
               target="_blank"
               rel="noopener noreferrer"
               class="accessibility-help">

                Accessibility Help ↗

            </a>

        `;


        navigation.after(toolbar);

    }


    // =====================================
    // AUTOMATIC SKIP TO MAIN CONTENT
    // =====================================

    function createSkipLink() {

        const main =
            document.querySelector("main");

        if (!main) return;


        if (!main.id) {

            main.id = "main-content";

        }

        main.setAttribute("tabindex", "-1");


        let skipLink =
            document.querySelector(".skip-link");


        if (!skipLink) {

            skipLink =
                document.createElement("a");

            skipLink.className =
                "skip-link";

            document.body.prepend(skipLink);

        }


        skipLink.href = "#" + main.id;

        skipLink.textContent =
            "Skip to main content";

    }


    // CREATE SHARED ACCESSIBILITY FEATURES

    createAccessibilityToolbar();

    createSkipLink();


    // =====================================
    // SCREEN READER SUPPORT LINK
    // =====================================

    const toolbar = document.querySelector(
        ".accessibility-toolbar"
    );

    if (toolbar &&
        !toolbar.querySelector(".accessibility-reader")) {

        const readerLink =
            document.createElement("a");

        readerLink.className =
            "accessibility-help accessibility-reader";

        readerLink.href =
            "https://www.nvaccess.org/";

        readerLink.target = "_blank";

        readerLink.rel = "noopener noreferrer";

        readerLink.textContent =
            "Screen Reader Support ↗";

        toolbar.appendChild(readerLink);

    }


    // =====================================
    // ENGLISH AND MALAY TRANSLATIONS
    // =====================================

    function updateAccessibilityLanguage() {

        const isMalay = root.lang === "ms";


        const translations = {

            large: isMalay
                ? "A+ Teks"
                : "A+ Text",

            contrast: isMalay
                ? "◐ Kontras"
                : "◐ Contrast",

            text: isMalay
                ? "▤ Teks Sahaja"
                : "▤ Text Only",

            motion: isMalay
                ? "Ⅱ Kurangkan Animasi"
                : "Ⅱ Reduce Motion",

            reset: isMalay
                ? "↻ Tetapkan Semula"
                : "↻ Reset"

        };


        const heading = document.querySelector(
            ".accessibility-heading"
        );

        if (heading) {

            heading.textContent = isMalay

                ? "✦ TETAPAN KEBOLEHCAPAIAN ✦"

                : "✦ ACCESSIBILITY SETTINGS ✦";

        }


        if (toolbar) {

            toolbar.setAttribute(

                "aria-label",

                isMalay
                    ? "Tetapan kebolehcapaian"
                    : "Accessibility settings"

            );

        }


        document.querySelectorAll("[data-access]")
            .forEach(function (button) {

                const option = button.dataset.access;

                if (translations[option]) {

                    button.textContent =
                        translations[option];

                }

            });


        document.querySelectorAll(
            ".accessibility-help"
        ).forEach(function (link) {

            if (link.classList.contains(
                "accessibility-reader"
            )) {

                link.textContent = isMalay

                    ? "Sokongan Pembaca Skrin ↗"

                    : "Screen Reader Support ↗";

            } else {

                link.textContent = isMalay

                    ? "Bantuan Kebolehcapaian ↗"

                    : "Accessibility Help ↗";

            }

        });


        const skipLink =
            document.querySelector(".skip-link");

        if (skipLink) {

            skipLink.textContent = isMalay

                ? "Langkau ke kandungan utama"

                : "Skip to main content";

        }

    }


    // =====================================
    // TEXT ALTERNATIVES FOR IMAGES
    // =====================================

    function updateImageDescriptions() {

        document.querySelectorAll("img")
            .forEach(function (image) {

                let description =
                    image.nextElementSibling;


                if (!description ||
                    !description.classList.contains(
                        "access-image-description"
                    )) {

                    description =
                        document.createElement("span");

                    description.className =
                        "access-image-description";

                    image.after(description);

                }


                const alternative = image.alt || "";


                if (description.textContent !== alternative) {

                    description.textContent =
                        alternative;

                }

                description.hidden =
                    !alternative.trim();

            });

    }


    // =====================================
    // APPLY ACCESSIBILITY SETTINGS
    // =====================================

    function applySettings() {

        Object.keys(defaults)
            .forEach(function (option) {

                root.classList.toggle(

                    "access-" + option,

                    Boolean(settings[option])

                );

            });


        document.querySelectorAll("[data-access]")
            .forEach(function (button) {

                const option = button.dataset.access;

                if (option !== "reset") {

                    button.setAttribute(

                        "aria-pressed",

                        String(Boolean(settings[option]))

                    );

                }

            });


        // TEXT ONLY MODE

        if (settings.text) {

            updateImageDescriptions();

            document.querySelectorAll("video")
                .forEach(function (video) {

                    video.pause();

                });

        } else {

            document.querySelectorAll(
                ".access-image-description"
            ).forEach(function (description) {

                description.remove();

            });

        }


        // SAVE SETTINGS

        try {

            localStorage.setItem(

                "nellyAccessibility",

                JSON.stringify(settings)

            );

        } catch (error) {

            // Settings still work on this page.

        }

    }


    // =====================================
    // ACCESSIBILITY BUTTONS
    // =====================================

    document.querySelectorAll("[data-access]")
        .forEach(function (button) {

            button.addEventListener(
                "click",
                function () {

                    const option =
                        button.dataset.access;


                    if (option === "reset") {

                        settings = { ...defaults };

                    } else if (option in defaults) {

                        settings[option] =
                            !settings[option];

                    }

                    applySettings();

                }
            );

        });


    // =====================================
    // DETECT LANGUAGE CHANGES
    // =====================================

    const languageObserver =
        new MutationObserver(function () {

            updateAccessibilityLanguage();

            if (settings.text) {

                updateImageDescriptions();

            }

        });


    languageObserver.observe(root, {

        attributes: true,

        attributeFilter: ["lang"]

    });


    // =====================================
    // DETECT IMAGE DESCRIPTION CHANGES
    // =====================================

    const imageObserver =
        new MutationObserver(function () {

            if (settings.text) {

                updateImageDescriptions();

            }

        });


    imageObserver.observe(document.body, {

        subtree: true,

        attributes: true,

        attributeFilter: ["alt"]

    });


    // =====================================
    // INITIAL WEBSITE SETTINGS
    // =====================================

    updateAccessibilityLanguage();

    applySettings();

});
