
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
        attendanceTableBody.replaceChildren();

        const response = await fetch("/api/employee/attendance");

        if (!response.ok) {
            throw new Error("Unable to load attendance records.");
        }

        const records = await response.json();

        attendanceSection.hidden = false;

        const profileSection = document.getElementById("profileSection");
        const leaveSection = document.getElementById("leaveSection");
        const salarySection = document.getElementById("salarySection");

        if (profileSection) profileSection.hidden = true;
        if (leaveSection) leaveSection.hidden = true;
        if (salarySection) salarySection.hidden = true;

        if (records.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = "No attendance records available.";

            row.appendChild(cell);
            attendanceTableBody.appendChild(row);

        } else {
            records.forEach(record => {
                const row = document.createElement("tr");

                const values = [
                    record.id,
                    record.attendanceDate,
                    record.status,
                    record.checkIn || "-",
                    record.checkOut || "-",
                    record.remarks || "-"
                ];

                values.forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value ?? "";
                    row.appendChild(cell);
                });

                attendanceTableBody.appendChild(row);
            });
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

// VIEW LEAVE REQUESTS

// VIEW LEAVE REQUESTS
async function viewLeaves() {
    const leaveSection = document.getElementById("leaveSection");
    const leaveTableBody = document.getElementById("leaveTableBody");

    try {
        leaveTableBody.replaceChildren();

        const loadingRow = document.createElement("tr");
        const loadingCell = document.createElement("td");
        loadingCell.colSpan = 6;
        loadingCell.textContent = "Loading leave requests...";
        loadingRow.appendChild(loadingCell);
        leaveTableBody.appendChild(loadingRow);

        const response = await fetch("/api/employee/leaves");

        if (!response.ok) {
            throw new Error("Unable to load leave requests.");
        }

        const leaves = await response.json();

        leaveSection.hidden = false;

        document.getElementById("profileSection").hidden = true;
        document.getElementById("attendanceSection").hidden = true;

        leaveTableBody.replaceChildren();

        if (leaves.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 6;
            cell.textContent = "No leave requests available.";

            row.appendChild(cell);
            leaveTableBody.appendChild(row);

        } else {
            leaves.forEach(leave => {
                const row = document.createElement("tr");

                const values = [
                    leave.id,
                    leave.leaveType,
                    leave.startDate,
                    leave.endDate,
                    leave.reason,
                    leave.status
                ];

                values.forEach(value => {
                    const cell = document.createElement("td");

                    // Safely display user-provided data
                    cell.textContent = value ?? "";

                    row.appendChild(cell);
                });

                leaveTableBody.appendChild(row);
            });
        }

        leaveSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    } catch (error) {
        showMessage(error.message, "red");
    }
}



// APPLY FOR LEAVE
async function applyLeave(event) {
    event.preventDefault();

    const leaveData = {
        leaveType: document.getElementById("leaveType").value,
        startDate: document.getElementById("leaveStartDate").value,
        endDate: document.getElementById("leaveEndDate").value,
        reason: document.getElementById("leaveReason").value.trim()
    };

    if (leaveData.endDate < leaveData.startDate) {
        showMessage("End date cannot be before start date.", "red");
        return;
    }

    try {
        const response = await fetch("/api/employee/leaves", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(leaveData)
        });

        if (!response.ok) {
            throw new Error(await response.text() ||
                "Unable to submit leave request.");
        }

        document.getElementById("leaveForm").reset();

        showMessage("Leave request submitted successfully!", "green");

        await viewLeaves();

    } catch (error) {
        showMessage(error.message, "red");
    }
}


// CLOSE LEAVE SECTION
function closeLeaves() {
    document.getElementById("leaveSection").hidden = true;
    showMessage("");
}


// VIEW EMPLOYEE SALARY

async function viewSalary() {
    const salarySection = document.getElementById("salarySection");
    const salaryTableBody = document.getElementById("salaryTableBody");

    try {
        salaryTableBody.replaceChildren();

        const response = await fetch("/api/employee/salary");

        if (!response.ok) {
            throw new Error(
                "Unable to load salary details. Status: " + response.status
            );
        }

        const salaries = await response.json();

        document.getElementById("profileSection").hidden = true;
        document.getElementById("attendanceSection").hidden = true;
        document.getElementById("leaveSection").hidden = true;

        salarySection.hidden = false;

        if (salaries.length === 0) {
            const row = document.createElement("tr");
            const cell = document.createElement("td");

            cell.colSpan = 7;
            cell.textContent = "No salary records available.";

            row.appendChild(cell);
            salaryTableBody.appendChild(row);

        } else {
            salaries.forEach(salary => {
                const monthName = new Date(
                    salary.payrollYear,
                    salary.payrollMonth - 1
                ).toLocaleString("en-IN", { month: "long" });

                const values = [
                    salary.id,
                    monthName,
                    salary.payrollYear,
                    "₹" + salary.basicSalary,
                    "₹" + salary.allowances,
                    "₹" + salary.deductions,
                    "₹" + salary.netSalary
                ];

                const row = document.createElement("tr");

                values.forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value ?? "";
                    row.appendChild(cell);
                });

                salaryTableBody.appendChild(row);
            });
        }

        salarySection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        showMessage("");

    } catch (error) {
        console.error("Salary loading error:", error);
        showMessage(error.message, "red");
    }
}



// CLOSE SALARY SECTION
function closeSalary() {

    const section = document.getElementById("salarySection");

    if (section) {
        section.hidden = true;
    }

    showMessage("");
}
