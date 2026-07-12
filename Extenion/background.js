chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.type === "SEND_URL") {

        fetch("http://localhost:5055/downloads", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                url: message.url
            })
        })
        .then(res => res.text())
        .then(data => {
            console.log("Server response:", data);
        })
        .catch(err => {
            console.error("Error:", err);
        });
    }
});