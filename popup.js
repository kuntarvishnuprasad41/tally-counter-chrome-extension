const countElement = document.getElementById("count");

async function loadCount() {
    const data = await chrome.storage.local.get("count");
    countElement.textContent = data.count || 0;
}

async function increment() {
    const data = await chrome.storage.local.get("count");
    const count = (data.count || 0) + 1;

    await chrome.storage.local.set({ count });

    countElement.textContent = count;
}

async function reset() {
    await chrome.storage.local.set({ count: 0 });
    countElement.textContent = 0;
}

document
    .getElementById("increment")
    .addEventListener("click", increment);

document
    .getElementById("reset")
    .addEventListener("click", reset);

loadCount();