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

function logout() {
    window.location.href = "/logout";
}

loadAdminDashboard();