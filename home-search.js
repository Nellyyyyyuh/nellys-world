
// NELLY'S WORLD - WEBSITE SEARCH

document.addEventListener("DOMContentLoaded", function () {

    const searchInput =
        document.getElementById("home-search");

    const searchResults =
        document.getElementById("home-search-results");

    const searchStatus =
        document.getElementById("home-search-status");

    const clearButton =
        document.getElementById("home-search-clear");

    if (!searchInput || !searchResults ||
        !searchStatus || !clearButton) return;


    // WEBSITE SEARCH INDEX

    const websitePages = [

        {
            en: "Home",
            ms: "Utama",
            url: "index.html",
            icon: "🏠",
            descriptionEn: "Welcome, introduction and website information.",
            descriptionMs: "Selamat datang, pengenalan dan maklumat laman web.",
            keywords: "home welcome introduction webmaster sitemap utama pengenalan"
        },

        {
            en: "Biodata",
            ms: "Biodata",
            url: "biodata.html",
            icon: "📁",
            descriptionEn: "About me, hobbies, favourite things and bucket list.",
            descriptionMs: "Tentang saya, hobi, kegemaran dan senarai impian.",
            keywords: "biodata profile about me hobbies food colours bucket list dreams travel instagram hobi warna impian makanan"
        },

        {
            en: "Experience",
            ms: "Pengalaman",
            url: "experience.html",
            icon: "💌",
            descriptionEn: "Working experience, internship and personal skills.",
            descriptionMs: "Pengalaman bekerja, latihan industri dan kemahiran.",
            keywords: "experience work inside scoop internship inqka aqa skills excel canva qis pengalaman kerja latihan industri kemahiran"
        },

        {
            en: "Education",
            ms: "Pendidikan",
            url: "education.html",
            icon: "📚",
            descriptionEn: "My academic journey and educational achievements.",
            descriptionMs: "Perjalanan pendidikan dan pencapaian akademik saya.",
            keywords: "education school university uitm diploma spm upsr upkk psra academic results pendidikan sekolah universiti keputusan"
        },

        {
            en: "Family",
            ms: "Keluarga",
            url: "family.html",
            icon: "♡",
            descriptionEn: "My family members, letters and precious memories.",
            descriptionMs: "Ahli keluarga, surat dan kenangan berharga.",
            keywords: "family papa mama sister parents letters memories keluarga ibu bapa adik surat"
        },

        {
            en: "Gallery",
            ms: "Galeri",
            url: "gallery.html",
            icon: "📷",
            descriptionEn: "Food, friends, university memories, photos and videos.",
            descriptionMs: "Makanan, rakan, kenangan universiti, foto dan video.",
            keywords: "gallery pictures photos food random friends university video photostrip galeri gambar makanan rakan kenangan"
        },

        {
            en: "Playlist",
            ms: "Senarai Lagu",
            url: "playlist.html",
            icon: "💿",
            descriptionEn: "My favourite artists and music collection.",
            descriptionMs: "Artis kegemaran dan koleksi muzik saya.",
            keywords: "playlist music songs ateez enhypen exo why dont we zara larsson one direction drip adrenaline i want you fatal trouble dont go overdose 8 letters love song midnight sun never forget you night changes you and i muzik lagu artis"
        }

    ];


    // SEARCH FUNCTION

    function displaySearchResults() {

        const isMalay =
            document.documentElement.lang === "ms";

        const query =
            searchInput.value.toLowerCase().trim();

        searchInput.placeholder = isMalay
            ? "Cari dunia saya..."
            : "Search my world...";

        searchResults.replaceChildren();

        if (query === "") {

            searchStatus.textContent = isMalay
                ? "✦ Taip kata kunci untuk mencari halaman."
                : "✦ Type a keyword to discover a page.";

            return;

        }

        const words = query.split(/\s+/);

        const matches = websitePages.filter(function (page) {

            const searchableText = [

                page.en,
                page.ms,
                page.descriptionEn,
                page.descriptionMs,
                page.keywords

            ].join(" ").toLowerCase();

            return words.every(function (word) {

                return searchableText.includes(word);

            });

        });


        // NO SEARCH RESULTS

        if (matches.length === 0) {

            searchStatus.textContent = isMalay
                ? "Tiada halaman dijumpai."
                : "No matching pages found.";

            return;

        }


        // NUMBER OF RESULTS

        searchStatus.textContent = isMalay
            ? matches.length + " halaman dijumpai."
            : matches.length + " page(s) found.";


        // CREATE CLICKABLE SEARCH RESULTS

        matches.forEach(function (page) {

            const link = document.createElement("a");

            link.href = page.url;
            link.className = "home-search-result";

            const icon = document.createElement("span");

            icon.className = "home-search-result-icon";
            icon.textContent = page.icon;
            icon.setAttribute("aria-hidden", "true");

            const information =
                document.createElement("div");

            const title =
                document.createElement("strong");

            title.textContent = isMalay
                ? page.ms
                : page.en;

            const description =
                document.createElement("small");

            description.textContent = isMalay
                ? page.descriptionMs
                : page.descriptionEn;

            information.appendChild(title);
            information.appendChild(description);

            link.appendChild(icon);
            link.appendChild(information);

            searchResults.appendChild(link);

        });

    }


    // SEARCH WHILE TYPING

    searchInput.addEventListener(
        "input",
        displaySearchResults
    );


    // CLEAR SEARCH

    clearButton.addEventListener("click", function () {

        searchInput.value = "";

        displaySearchResults();

        searchInput.focus();

    });


    // UPDATE WHEN LANGUAGE CHANGES

    const languageObserver = new MutationObserver(
        displaySearchResults
    );

    languageObserver.observe(document.documentElement, {

        attributes: true,
        attributeFilter: ["lang"]

    });


    // INITIAL SEARCH DISPLAY

    displaySearchResults();

});
