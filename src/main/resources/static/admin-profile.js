
async function loadProfile() {
    try {
        const response = await fetch("/api/auth/profile");

        if (!response.ok) {
            throw new Error("Unable to load profile");
        }

        const profile = await response.json();

        document.getElementById("fullName").value = profile.fullName;
        document.getElementById("email").value = profile.email;
        document.getElementById("role").value = profile.role;

        document.getElementById("displayName").textContent = profile.fullName;
        document.getElementById("displayEmail").textContent = profile.email;

        document.getElementById("profileAvatar").textContent =
            profile.fullName.trim().charAt(0).toUpperCase();

        document.getElementById("message").textContent = "";

    } catch (error) {
        document.getElementById("message").textContent = error.message;
    }
}

document.getElementById("profileForm").addEventListener("submit", async function(event) {
    event.preventDefault();

    const profileData = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim()
    };

    try {
        const response = await fetch("/api/auth/profile", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(profileData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(typeof result === "string" ? result : "Profile update failed");
        }

        document.getElementById("message").textContent =
            "Profile updated successfully!";

        document.getElementById("message").style.color = "green";

        await loadProfile();

    } catch (error) {
        document.getElementById("message").textContent = error.message;
        document.getElementById("message").style.color = "red";
    }
});

loadProfile();
