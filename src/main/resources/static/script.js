
const employeeForm = document.getElementById("employeeForm");

employeeForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const employee = {
        employeeName: document.getElementById("employeeName").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        joiningDate: document.getElementById("joiningDate").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value,
        basicSalary: Number(document.getElementById("basicSalary").value),
        allowances: Number(document.getElementById("allowances").value),
        deductions: Number(document.getElementById("deductions").value)
    };

    try {

        const response = await fetch("/api/employees", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(employee)
        });

        if (!response.ok) {
            throw new Error("Employee registration failed");
        }

        const result = await response.json();

        document.getElementById("message").innerText =
            "Employee registered successfully! Employee ID: " + result.id;

        employeeForm.reset();

    } catch (error) {

        document.getElementById("message").innerText =
            "Error: " + error.message;

    }

});
