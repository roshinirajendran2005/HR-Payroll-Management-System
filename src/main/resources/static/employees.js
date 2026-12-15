
async function loadEmployees() {

    try {

        const response = await fetch("/api/employees");

        if (!response.ok) {
            throw new Error("Unable to fetch employees");
        }

        const employees = await response.json();

        const table = document.getElementById("employeeTable");

        table.innerHTML = "";

        employees.forEach(employee => {

            const row = `
                <tr>
                    <td>${employee.id}</td>
                    <td>${employee.employeeName}</td>
                    <td>${employee.phone}</td>
                    <td>${employee.email}</td>
                    <td>${employee.department}</td>
                    <td>${employee.designation}</td>
                    <td>${employee.basicSalary}</td>
                    <td>${employee.allowances}</td>
                    <td>${employee.deductions}</td>

                    <td style="white-space: nowrap;">

                        <button class="edit-btn" data-id="${employee.id}">
                            Edit
                        </button>

                        <button onclick="deleteEmployee(${employee.id})">
                            Delete
                        </button>

                    </td>
                </tr>
            `;

            table.innerHTML += row;

        });

        // Edit button functionality
        // Edit button functionality
        document.getElementById("employeeTable").addEventListener("click", function(event) {

            const button = event.target.closest(".edit-btn");

            if (!button) {
                return;
            }

            const id = button.getAttribute("data-id");

            window.location.href = "/edit-employee.html?id=" + id;

        });

    } catch (error) {

        alert("Error loading employees: " + error.message);

    }
}


// Delete Employee
async function deleteEmployee(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch("/api/employees/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Employee deletion failed");
        }

        alert("Employee deleted successfully!");

        await loadEmployees();

    } catch (error) {

        alert("Error: " + error.message);

    }
}


// Load employees when page opens
loadEmployees();
