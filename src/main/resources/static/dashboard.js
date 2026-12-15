
// Display today's date
document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

// Load dashboard statistics
async function loadDashboard() {
    try {
        const [employeesResponse, attendanceResponse,
            leavesResponse, payrollResponse] = await Promise.all([
            fetch("/api/employees"),
            fetch("/api/attendance"),
            fetch("/api/leaves"),
            fetch("/api/payroll")
        ]);

        if (!employeesResponse.ok || !attendanceResponse.ok ||
            !leavesResponse.ok || !payrollResponse.ok) {
            throw new Error("Unable to load all dashboard statistics.");
        }

        const employees = await employeesResponse.json();
        const attendance = await attendanceResponse.json();
        const leaves = await leavesResponse.json();
        const payroll = await payrollResponse.json();

        const today = new Date().toLocaleDateString("en-CA");

        const presentToday = attendance.filter(record =>
            record.attendanceDate === today &&
            record.status?.toUpperCase() === "PRESENT"
        ).length;

        const pendingLeaves = leaves.filter(record =>
            record.status?.toUpperCase() === "PENDING"
        ).length;

        document.getElementById("employeeCount").textContent =
            employees.length;

        document.getElementById("presentCount").textContent =
            presentToday;

        document.getElementById("leaveCount").textContent =
            pendingLeaves;

        document.getElementById("payrollCount").textContent =
            payroll.length;

    } catch (error) {
        console.error("Dashboard error:", error);
        document.getElementById("employeeCount").textContent = "!";
        document.getElementById("presentCount").textContent = "!";
        document.getElementById("leaveCount").textContent = "!";
        document.getElementById("payrollCount").textContent = "!";
    }
}

loadDashboard();
