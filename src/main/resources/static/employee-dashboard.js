
console.log("Employee Dashboard JS Loaded");

// Logout
function logout() {
    window.location.href = "/logout";
}


// Display messages
function showMessage(text, color = "black") {
    const message = document.getElementById("message");

    if (message) {
        message.textContent = text;
        message.style.color = color;
    }
}


// View employee profile
async function viewProfile() {
    await loadProfile(false);
}


// Edit employee profile
async function editProfile() {
    await loadProfile(true);
}


// Load employee profile
async function loadProfile(editMode) {

    const section = document.getElementById("profileSection");
    const saveButton = document.getElementById("saveProfileButton");
    const cancelButton = document.getElementById("cancelProfileButton");

    if (!section) {
        showMessage("Profile section not found.", "red");
        return;
    }

    showMessage("Loading profile...");

    try {

        const response = await fetch("/api/employee/profile");

        if (!response.ok) {
            throw new Error(
                response.status === 404
                    ? "Employee profile not found. Check whether the employee email matches the registered login email."
                    : "Unable to load employee profile. Status: " + response.status
            );
        }

        const employee = await response.json();

        // Display employee details
        document.getElementById("profileId").value =
            employee.id ?? "";

        document.getElementById("profileName").value =
            employee.employeeName ?? "";

        document.getElementById("profileEmail").value =
            employee.email ?? "";

        document.getElementById("profilePhone").value =
            employee.phone ?? "";

        document.getElementById("profileDepartment").value =
            employee.department ?? "";

        document.getElementById("profileDesignation").value =
            employee.designation ?? "";

        document.getElementById("profileJoiningDate").value =
            employee.joiningDate ?? "";

        // Enable editing only for name and phone
        document.getElementById("profileName").readOnly = !editMode;
        document.getElementById("profilePhone").readOnly = !editMode;

        // Show or hide buttons
        if (saveButton) {
            saveButton.hidden = !editMode;
        }

        if (cancelButton) {
            cancelButton.hidden = !editMode;
        }

        // Show profile section
        section.hidden = false;

        showMessage("");

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {

        console.error("Profile loading error:", error);
        showMessage(error.message, "red");
    }
}


// Save employee profile
async function saveProfile() {

    const employeeName =
        document.getElementById("profileName").value.trim();

    const phone =
        document.getElementById("profilePhone").value.trim();

    if (!employeeName || !phone) {
        showMessage("Name and phone are required.", "red");
        return;
    }

    const updatedProfile = {
        employeeName: employeeName,
        phone: phone
    };

    try {

        showMessage("Updating profile...");

        const response = await fetch("/api/employee/profile", {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedProfile)
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(
                errorText || "Unable to update employee profile."
            );
        }

        // Reload profile in view mode
        await loadProfile(false);

        showMessage("Profile updated successfully!", "green");

    } catch (error) {

        console.error("Profile update error:", error);
        showMessage(error.message, "red");
    }
}


// Close profile section
function closeProfile() {

    const section = document.getElementById("profileSection");

    if (section) {
        section.hidden = true;
    }

    showMessage("");
}


// Other service notification
function showNotice(event, serviceName = "This service") {

    if (event) {
        event.preventDefault();
    }

    const message = document.getElementById("message");

    if (message) {
        message.textContent =
            serviceName + " will be connected in the next implementation step.";

        message.style.color = "#b45309";
    }
}

async function viewAttendance() {
    const attendanceSection = document.getElementById("attendanceSection");
    const attendanceTableBody = document.getElementById("attendanceTableBody");

    try {
        attendanceTableBody.innerHTML =
            `<tr><td colspan="6">Loading attendance records...</td></tr>`;

        const response = await fetch("/api/employee/attendance");

        if (!response.ok) {
            throw new Error("Unable to load attendance records.");
        }

        const records = await response.json();

        attendanceSection.hidden = false;

        const profileSection = document.getElementById("profileSection");
        if (profileSection) {
            profileSection.hidden = true;
        }

        if (records.length === 0) {
            attendanceTableBody.innerHTML =
                `<tr><td colspan="6">No attendance records available.</td></tr>`;
        } else {
            attendanceTableBody.innerHTML = records.map(record => `
                <tr>
                    <td>${record.id}</td>
                    <td>${record.attendanceDate}</td>
                    <td>${record.status}</td>
                    <td>${record.checkIn || "-"}</td>
                    <td>${record.checkOut || "-"}</td>
                    <td>${record.remarks || "-"}</td>
                </tr>
            `).join("");
        }

        attendanceSection.scrollIntoView({ behavior: "smooth" });

    } catch (error) {
        showMessage(error.message, "red");
    }
}
// Close attendance section
function closeAttendance() {
    const section = document.getElementById("attendanceSection");

    if (section) {
        section.hidden = true;
    }

    showMessage("");
}