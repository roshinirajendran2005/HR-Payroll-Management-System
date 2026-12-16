
async function loadAccountSettings() {
    try {
        const response = await fetch("/api/auth/profile");

        if (!response.ok) {
            throw new Error("Unable to load account information");
        }

        const profile = await response.json();

        document.getElementById("settingName").textContent = profile.fullName;
        document.getElementById("settingEmail").textContent = profile.email;
        document.getElementById("settingRole").textContent = profile.role;

        document.getElementById("settingCreated").textContent =
            profile.createdAt
                ? new Date(profile.createdAt).toLocaleString()
                : "Not available";

        loadPreferences();

    } catch (error) {
        document.getElementById("settingsMessage").textContent = error.message;
    }
}

function loadPreferences() {
    document.getElementById("notifications").checked =
        localStorage.getItem("adminNotifications") !== "false";

    document.getElementById("compactDashboard").checked =
        localStorage.getItem("compactDashboard") === "true";
}

function savePreferences() {
    const notifications =
        document.getElementById("notifications").checked;

    const compact =
        document.getElementById("compactDashboard").checked;

    localStorage.setItem("adminNotifications", notifications);
    localStorage.setItem("compactDashboard", compact);

    const message = document.getElementById("settingsMessage");
    message.textContent = "Preferences saved successfully!";
    message.style.color = "green";
}

loadAccountSettings();
