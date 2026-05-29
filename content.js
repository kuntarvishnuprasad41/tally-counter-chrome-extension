(async function () {

    if (document.getElementById("tally-counter-overlay"))
        return;

    const data = await chrome.storage.local.get([
        "count",
        "visible",
        "position"
    ]);

    const counter = document.createElement("div");

    counter.id = "tally-counter-overlay";

    Object.assign(counter.style, {
        position: "fixed",
        zIndex: "2147483647",

        background: "transparent",
        color: "rgba(0,0,0,0.25)",

        fontSize: "72px",
        fontWeight: "700",

        textShadow:
            "1px 1px 2px rgba(255,255,255,0.3)",

        userSelect: "none",
        cursor: "grab",

        transition:
            "opacity 0.2s ease"
    });

    if (data.position) {

        counter.style.left =
            data.position.left;

        counter.style.top =
            data.position.top;

    } else {

        counter.style.bottom = "20px";
        counter.style.right = "20px";
    }

    counter.textContent =
        data.count || 0;

    counter.style.display =
        data.visible === false
            ? "none"
            : "block";

    document.body.appendChild(counter);

    let dragging = false;
    let moved = false;

    let offsetX = 0;
    let offsetY = 0;

    counter.addEventListener(
        "mousedown",
        (e) => {

            dragging = true;
            moved = false;

            const rect =
                counter.getBoundingClientRect();

            offsetX =
                e.clientX - rect.left;

            offsetY =
                e.clientY - rect.top;

            counter.style.cursor =
                "grabbing";

            e.preventDefault();
        }
    );

    document.addEventListener(
        "mousemove",
        (e) => {

            if (!dragging)
                return;

            moved = true;

            counter.style.left =
                `${e.clientX - offsetX}px`;

            counter.style.top =
                `${e.clientY - offsetY}px`;

            counter.style.right =
                "auto";

            counter.style.bottom =
                "auto";
        }
    );

    document.addEventListener(
        "mouseup",
        async () => {

            if (!dragging)
                return;

            dragging = false;

            counter.style.cursor =
                "grab";

            await chrome.storage.local.set({
                position: {
                    left:
                        counter.style.left,
                    top:
                        counter.style.top
                }
            });
        }
    );

    counter.addEventListener(
        "click",
        async () => {

            if (moved)
                return;

            const data =
                await chrome.storage.local.get(
                    "count"
                );

            await chrome.storage.local.set({
                count:
                    (data.count || 0) + 1
            });
        }
    );

    chrome.storage.onChanged.addListener(
        (changes) => {

            if (changes.count) {

                counter.textContent =
                    changes.count.newValue;
            }

            if (changes.visible) {

                counter.style.display =
                    changes.visible.newValue
                        ? "block"
                        : "none";
            }
        }
    );

})();