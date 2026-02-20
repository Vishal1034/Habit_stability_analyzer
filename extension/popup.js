document.getElementById("saveHabit").addEventListener("click", () => {

    const habitName = document.getElementById("habitName").value;
    const allowedSites = document.getElementById("allowedSites").value
        .split(",")
        .map(site => site.trim());
    const startTime = document.getElementById("startTime").value;
    const endTime = document.getElementById("endTime").value;
    const requiredMinutes = parseInt(document.getElementById("requiredMinutes").value);

    const habit = {
        habitName,
        allowedSites,
        startTime,
        endTime,
        requiredMinutes
    };

    chrome.storage.local.set({ habitConfig: habit }, () => {
        document.getElementById("status").innerText = "Habit Saved!";
        console.log("Habit saved:", habit);
    });
});