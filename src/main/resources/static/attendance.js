
const form = document.getElementById("attendanceForm");
const message = document.getElementById("message");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const attendance = {
        employeeId: Number(document.getElementById("employeeId").value),
        attendanceDate: document.getElementById("attendanceDate").value,
        status: document.getElementById("status").value,
        checkIn: document.getElementById("checkIn").value || null,
        checkOut: document.getElementById("checkOut").value || null,
        remarks: document.getElementById("remarks").value
    };

    try {
        const response = await fetch("/api/attendance", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(attendance)
        });

        if (!response.ok) {
            const error = await response.text();
            throw new Error(error || "Unable to save attendance");
        }

        message.innerText = "Attendance saved successfully!";
        form.reset();
        await loadAttendance();

    } catch (error) {
        message.innerText = "Error: " + error.message;
    }
});

async function loadAttendance() {
    try {
        const response = await fetch("/api/attendance");

        if (!response.ok) {
            throw new Error("Unable to load attendance");
        }

        const records = await response.json();
        const table = document.getElementById("attendanceTable");

        table.innerHTML = "";

        records.forEach(record => {
            const row = document.createElement("tr");

            const values = [
                record.id,
                record.employee.id,
                record.employee.employeeName,
                record.attendanceDate,
                record.status,
                record.checkIn || "-",
                record.checkOut || "-"
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => {
                deleteAttendance(record.id);
            });

            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);
            table.appendChild(row);
        });

    } catch (error) {
        message.innerText = error.message;
    }
}

async function deleteAttendance(id) {
    if (!confirm("Are you sure you want to delete this attendance?")) {
        return;
    }

    try {
        const response = await fetch("/api/attendance/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Attendance deletion failed");
        }

        message.innerText = "Attendance deleted successfully!";
        await loadAttendance();

    } catch (error) {
        message.innerText = error.message;
    }
}

loadAttendance();
