
const params = new URLSearchParams(window.location.search);
const employeeId = params.get("id");

// Load existing employee details
async function loadEmployeeDetails() {

    const message = document.getElementById("message");

    try {

        if (!employeeId) {
            throw new Error("Employee ID is missing from URL");
        }

        const response = await fetch("/api/employees/" + employeeId);

        if (!response.ok) {
            throw new Error("Unable to load employee details");
        }

        const employee = await response.json();

        document.getElementById("employeeName").value = employee.employeeName;
        document.getElementById("phone").value = employee.phone;
        document.getElementById("email").value = employee.email;
        document.getElementById("joiningDate").value = employee.joiningDate;
        document.getElementById("department").value = employee.department;
        document.getElementById("designation").value = employee.designation;
        document.getElementById("basicSalary").value = employee.basicSalary;
        document.getElementById("allowances").value = employee.allowances;
        document.getElementById("deductions").value = employee.deductions;

        message.innerText = "Employee details loaded successfully!";

    } catch (error) {

        message.innerText = error.message;

    }
}


// Update Employee
async function updateEmployee() {

    const currentId = employeeId;

    if (!currentId) {
        document.getElementById("message").innerText =
            "Employee ID is missing from URL";
        return;
    }

    const updatedEmployee = {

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

        const response = await fetch("/api/employees/" + currentId, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(updatedEmployee)

        });

        if (!response.ok) {
            throw new Error("Update failed. Status: " + response.status);
        }

        document.getElementById("message").innerText =
            "Employee updated successfully!";

    } catch (error) {

        document.getElementById("message").innerText =
            error.message;

    }
}


// Load details when page opens
loadEmployeeDetails();

document.getElementById("updateButton")
    .addEventListener("click", updateEmployee);
