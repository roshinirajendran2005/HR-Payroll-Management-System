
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
            const row = document.createElement("tr");

            const values = [
                employee.id,
                employee.employeeName,
                employee.phone,
                employee.email,
                employee.department,
                employee.designation,
                employee.basicSalary,
                employee.allowances,
                employee.deductions
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            actionCell.style.whiteSpace = "nowrap";

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.className = "edit-btn";
            editButton.dataset.id = employee.id;

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.dataset.id = employee.id;
            deleteButton.className = "delete-btn";

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);

            row.appendChild(actionCell);
            table.appendChild(row);
        });

    } catch (error) {
        alert("Error loading employees: " + error.message);
    }
}

// Handle Edit and Delete buttons
document.getElementById("employeeTable").addEventListener("click", function(event) {

    const editButton = event.target.closest(".edit-btn");
    const deleteButton = event.target.closest(".delete-btn");

    if (editButton) {
        const id = editButton.dataset.id;
        window.location.href = "/edit-employee.html?id=" + encodeURIComponent(id);
    }

    if (deleteButton) {
        deleteEmployee(deleteButton.dataset.id);
    }
});

// Delete Employee
async function deleteEmployee(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch("/api/employees/" + encodeURIComponent(id), {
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

// Load employees
loadEmployees();
