
async function loadSecurityDetails() {
    try {
        const response = await fetch("/api/auth/profile");

        if (!response.ok) {
            throw new Error("Unable to load account details");
        }

        const profile = await response.json();

        document.getElementById("adminRole").textContent =
            profile.role || "Not available";

    } catch (error) {
        document.getElementById("adminRole").textContent =
            "Unable to load role";
        console.error(error);
    }
}

function changePassword() {
    window.location.href = "/admin-change-password.html";
}

loadSecurityDetails();
