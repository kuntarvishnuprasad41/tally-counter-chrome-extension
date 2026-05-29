chrome.commands.onCommand.addListener(async (command) => {

    const data = await chrome.storage.local.get([
        "count",
        "visible"
    ]);

    const count = data.count || 0;
    const visible = data.visible ?? true;

    if (command === "increment-counter") {

        await chrome.storage.local.set({
            count: count + 1
        });
    }

    if (command === "reset-counter") {

        await chrome.storage.local.set({
            count: 0
        });
    }

    if (command === "toggle-counter") {

        await chrome.storage.local.set({
            visible: !visible
        });

        console.log(
            "Counter visibility:",
            !visible
        );
    }
});