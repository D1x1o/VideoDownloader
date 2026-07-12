document.getElementById("send").addEventListener("click", async () => {
    console.log("--docker catch extension button click--");

    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    console.log("TAB:", tab);

    if (!tab?.url) {
        console.log("--cant find url--");
        return;
    }

    console.log("--sending...--", tab.url);

    chrome.runtime.sendMessage({
        type: "SEND_URL",
        url: tab.url
    });
});