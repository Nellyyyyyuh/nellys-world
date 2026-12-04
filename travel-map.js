
// RESPONSIVE DREAM DESTINATIONS IMAGE MAP

document.addEventListener("DOMContentLoaded", function () {

    const image =
        document.getElementById("dream-map-image");

    const areas =
        document.querySelectorAll(
            'map[name="dream-destination-map"] area'
        );

    if (!image || !areas.length) return;


    // SAVE ORIGINAL COORDINATES

    areas.forEach(function (area) {

        area.dataset.originalCoords =
            area.getAttribute("coords");

    });


    // RESIZE IMAGE MAP COORDINATES

    function resizeImageMap() {

        const width = image.clientWidth;
        const height = image.clientHeight;

        if (!width || !height) return;

        const scaleX = width / 1200;
        const scaleY = height / 900;

        areas.forEach(function (area) {

            const originalCoords =
                area.dataset.originalCoords
                    .split(",")
                    .map(Number);

            const newCoords =
                originalCoords.map(function (coord, index) {

                    return Math.round(
                        coord * (
                            index % 2 === 0
                                ? scaleX
                                : scaleY
                        )
                    );

                });

            area.setAttribute(
                "coords",
                newCoords.join(",")
            );

        });

    }


    // UPDATE AFTER IMAGE LOADS

    image.addEventListener("load", resizeImageMap);


    // UPDATE WHEN SCREEN SIZE CHANGES

    window.addEventListener("resize", resizeImageMap);

    if ("ResizeObserver" in window) {

        const observer =
            new ResizeObserver(resizeImageMap);

        observer.observe(image);

    }


    // INITIAL IMAGE MAP

    if (image.complete) {

        resizeImageMap();

    }

});
