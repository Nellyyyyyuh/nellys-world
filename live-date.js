function updateLiveDate() {

    const now = new Date();

    const language =
        document.documentElement.lang === "ms"
        ? "ms-MY"
        : "en-GB";

    const day = now.toLocaleDateString(language, {
        weekday: "long",
        timeZone: "Asia/Kuala_Lumpur"
    });

    const date = now.toLocaleDateString(language, {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kuala_Lumpur"
    });

    const dayElement =
        document.getElementById("live-day");

    const dateElement =
        document.getElementById("live-date");

    if (dayElement && dateElement) {

        dayElement.textContent = day.toUpperCase();

        dateElement.textContent = date.toUpperCase();

    }

}

updateLiveDate();

setInterval(updateLiveDate, 1000);