
async function loadAdminDashboard() {

    try {
        const [employeesResponse, attendanceResponse,
            leavesResponse, payrollResponse] = await Promise.all([
            fetch("/api/employees"),
            fetch("/api/attendance"),
            fetch("/api/leaves"),
            fetch("/api/payroll")
        ]);

        if (!employeesResponse.ok ||
            !attendanceResponse.ok ||
            !leavesResponse.ok ||
            !payrollResponse.ok) {
            throw new Error("Unable to load dashboard information");
        }

        const employees = await employeesResponse.json();
        const attendance = await attendanceResponse.json();
        const leaves = await leavesResponse.json();
        const payroll = await payrollResponse.json();

        document.getElementById("totalEmployees").textContent =
            employees.length;

        document.getElementById("totalAttendance").textContent =
            attendance.length;

        const pendingCount = leaves.filter(leave =>
            leave.status === "PENDING"
        ).length;

        document.getElementById("pendingLeaves").textContent =
            pendingCount;

        document.getElementById("totalPayroll").textContent =
            payroll.length;

    } catch (error) {
        console.error("Dashboard error:", error);
    }
}


// Load logged-in Admin Profile

async function loadAdminProfile() {

    try {
        const response = await fetch("/api/auth/profile");

        if (!response.ok) {
            throw new Error("Unable to load admin profile");
        }

        const profile = await response.json();

        const name = profile.fullName || "Administrator";
        const email = profile.email || "";
        const initial = name.trim().charAt(0).toUpperCase() || "A";

        document.getElementById("adminName").textContent = name;
        document.getElementById("dropdownAdminName").textContent = name;
        document.getElementById("adminEmail").textContent = email;
        document.getElementById("welcomeAdminName").textContent = name;

        document.getElementById("adminAvatar").textContent = initial;
        document.getElementById("dropdownAvatar").textContent = initial;

    } catch (error) {
        console.error("Admin profile error:", error);
        document.getElementById("adminName").textContent =
            "Administrator";
    }
}


// Toggle Profile Dropdown

function toggleProfileMenu() {

    const dropdown = document.getElementById("profileDropdown");

    dropdown.classList.toggle("show");
}


// Close dropdown when clicking outside

document.addEventListener("click", function(event) {

    const container = document.querySelector(".profile-container");
    const dropdown = document.getElementById("profileDropdown");

    if (container && !container.contains(event.target)) {
        dropdown.classList.remove("show");
    }
});


// Profile menu options - UI placeholders for next implementation
function openAdminProfile() {
    window.location.href = "/admin-profile.html";
}

function openAccountSettings() {
    window.location.href = "/admin-settings.html";
}

function openChangePassword() {
    alert("Change Password will be implemented next.");
}

function openSecuritySettings() {
    alert("Security Settings will be implemented next.");
}


// Logout

function logout() {
    window.location.href = "/logout";
}


// Load dashboard and profile

loadAdminDashboard();
loadAdminProfile();
