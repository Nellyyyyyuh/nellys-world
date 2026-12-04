
// =====================================
// WEBSITE CREATION AND UPDATE DATES
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    // EDIT YOUR WEBSITE DATES HERE

    const createdDate = "2026-11-18";
    const updatedDate = "2026-12-03";

    const footer = document.querySelector("footer");

    if (!footer) return;


    // CREATE WEBSITE DATE SECTION

    const dateSection = document.createElement("div");

    dateSection.className = "website-dates";

    dateSection.innerHTML = `

        <div class="website-date-item">

            <span class="website-date-icon"
                  aria-hidden="true">▦</span>

            <span class="website-date-label"
                  id="created-date-label">

                ✦ DATE CREATED

            </span>

            <time id="website-created-date"
                  datetime="${createdDate}"></time>

        </div>

        <div class="website-date-item">

            <span class="website-date-icon"
                  aria-hidden="true">↻</span>

            <span class="website-date-label"
                  id="updated-date-label">

                ✦ LAST UPDATED

            </span>

            <time id="website-updated-date"
                  datetime="${updatedDate}"></time>

        </div>

    `;

    footer.appendChild(dateSection);


    // FOOTER SIGNATURE

    const signature = document.createElement("p");

    signature.className = "website-footer-signature";

    footer.appendChild(signature);


    // FORMAT WEBSITE DATES

    function formatDate(date, language) {

        return new Date(date + "T00:00:00Z")
            .toLocaleDateString(language, {

                day: "numeric",
                month: "long",
                year: "numeric",
                timeZone: "Asia/Kuala_Lumpur"

            });

    }


    // ENGLISH AND MALAY SUPPORT

    function updateWebsiteDates() {

        const isMalay =
            document.documentElement.lang === "ms";

        const language =
            isMalay ? "ms-MY" : "en-GB";


        document.getElementById(
            "created-date-label"
        ).textContent =

            isMalay
            ? "✦ TARIKH DICIPTA"
            : "✦ DATE CREATED";


        document.getElementById(
            "updated-date-label"
        ).textContent =

            isMalay
            ? "✦ KEMAS KINI TERAKHIR"
            : "✦ LAST UPDATED";


        document.getElementById(
            "website-created-date"
        ).textContent =

            formatDate(createdDate, language);


        document.getElementById(
            "website-updated-date"
        ).textContent =

            formatDate(updatedDate, language);


        signature.textContent =

            isMalay
            ? "Dihasilkan dengan kreativiti dan kenangan kecil. ♡"
            : "Made with creativity and little memories. ♡";

    }


    // DETECT LANGUAGE CHANGES

    const languageObserver =
        new MutationObserver(updateWebsiteDates);

    languageObserver.observe(

        document.documentElement,

        {
            attributes: true,
            attributeFilter: ["lang"]
        }

    );


    // INITIAL DISPLAY

    updateWebsiteDates();

});
