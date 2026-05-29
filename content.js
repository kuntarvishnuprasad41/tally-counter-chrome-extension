function createCounter() {

    if (document.getElementById("tally-counter-overlay"))
        return;

    const counter = document.createElement("div");

    counter.id = "tally-counter-overlay";

    counter.style.position = "fixed";
    counter.style.top = "20px";
    counter.style.right = "20px";

    counter.style.zIndex = "2147483647";

    counter.style.background = "#111";
    counter.style.color = "white";

    counter.style.padding = "12px 18px";
    counter.style.borderRadius = "12px";

    counter.style.fontSize = "32px";
    counter.style.fontWeight = "bold";

    counter.style.boxShadow =
        "0 2px 10px rgba(0,0,0,0.3)";

    counter.textContent = "0";

    counter.style.background = "transparent";
    counter.style.color = "rgba(0,0,0,0.25)";
    counter.style.fontSize = "72px";
    counter.style.fontWeight = "700";
    counter.style.textShadow = "1px 1px 2px rgba(255,255,255,0.3)";
    counter.style.pointerEvents = "none";

    document.body.appendChild(counter);
}

async function updateCounter() {

    const data =
        await chrome.storage.local.get("count");

    const counter =
        document.getElementById(
            "tally-counter-overlay"
        );

    if (counter) {
        counter.textContent =
            data.count || 0;
    }
}

chrome.storage.onChanged.addListener((changes) => {

    const counter =
        document.getElementById(
            "tally-counter-overlay"
        );

    if (!counter)
        return;

    if (changes.visible) {

        counter.style.display =
            changes.visible.newValue
                ? "block"
                : "none";
    }

    if (changes.count) {

        counter.textContent =
            changes.count.newValue;
    }
});

createCounter();
updateCounter();
applyVisibility();

chrome.storage.onChanged.addListener(
    (changes) => {

        if (changes.count) {

            const counter =
                document.getElementById(
                    "tally-counter-overlay"
                );

            if (counter) {

                counter.textContent =
                    changes.count.newValue;
            }
        }
    }
);

async function applyVisibility() {

    const data =
        await chrome.storage.local.get("visible");

    const counter =
        document.getElementById(
            "tally-counter-overlay"
        );

    if (!counter)
        return;

    counter.style.display =
        data.visible === false
            ? "none"
            : "block";
}