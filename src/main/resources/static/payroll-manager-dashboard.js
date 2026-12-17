
async function loadPayrollManager() {
    try {
        const response = await fetch("/api/auth/profile");

        if (!response.ok) {
            window.location.href = "/login.html";
            return;
        }

        const user = await response.json();

        if (user.role !== "PAYROLL_MANAGER") {
            window.location.href = "/login.html";
            return;
        }

        document.querySelector("header p").textContent =
            "Welcome, " + user.fullName + "!";
    } catch (error) {
        console.error("Unable to load profile:", error);
    }
}

function logout() {
    window.location.href = "/logout";
}

document.addEventListener("DOMContentLoaded", loadPayrollManager);
