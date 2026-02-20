let activeTab = null;
let startTime = null;

chrome.tabs.onActivated.addListener(async (activeInfo) => {
    try {
        const tab = await chrome.tabs.get(activeInfo.tabId);

        if (!tab.url || tab.url.startsWith("chrome://") || tab.url.startsWith("brave://")) {
            return;
        }

        const currentTime = Date.now();

        // If there was a previous tab active, log its time
        if (activeTab && startTime) {
            const duration = currentTime - startTime;

            const logEntry = {
                url: activeTab,
                startTime: startTime,
                endTime: currentTime,
                duration: duration
            };

            saveLog(logEntry);
        }

        // Set new active tab
        activeTab = tab.url;
        startTime = currentTime;

        console.log("Now tracking:", activeTab);

    } catch (error) {
        console.error("Error tracking tab:", error);
    }
});

function saveLog(entry) {
    chrome.storage.local.get(["activityLogs"], function (result) {
        let logs = result.activityLogs || [];
        logs.push(entry);

        chrome.storage.local.set({ activityLogs: logs }, function () {
            console.log("Log saved:", entry);
        });
    });
}