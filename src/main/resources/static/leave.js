
const leaveForm = document.getElementById("leaveForm");
const leaveTable = document.getElementById("leaveTable");
const message = document.getElementById("message");

// Apply for leave
leaveForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const leaveData = {
        employeeId: Number(document.getElementById("employeeId").value),
        leaveType: document.getElementById("leaveType").value,
        startDate: document.getElementById("startDate").value,
        endDate: document.getElementById("endDate").value,
        reason: document.getElementById("reason").value
    };

    try {
        const response = await fetch("/api/leaves", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(leaveData)
        });

        if (!response.ok) {
            throw new Error("Unable to apply for leave");
        }

        message.innerText = "Leave applied successfully!";
        leaveForm.reset();
        loadLeaves();

    } catch (error) {
        message.innerText = error.message;
    }
});

// View all leave requests
async function loadLeaves() {
    try {
        const response = await fetch("/api/leaves");

        if (!response.ok) {
            throw new Error("Unable to load leave requests");
        }

        const leaves = await response.json();

        leaveTable.innerHTML = "";

        leaves.forEach(leave => {
            const row = document.createElement("tr");

            const values = [
                leave.id,
                leave.employee.employeeName,
                leave.leaveType,
                leave.startDate,
                leave.endDate,
                leave.reason,
                leave.status
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");

            if (leave.status === "PENDING") {
                const approveButton = document.createElement("button");
                approveButton.textContent = "Approve";
                approveButton.onclick = () =>
                    updateLeaveStatus(leave.id, "APPROVED");

                const rejectButton = document.createElement("button");
                rejectButton.textContent = "Reject";
                rejectButton.onclick = () =>
                    updateLeaveStatus(leave.id, "REJECTED");

                actionCell.appendChild(approveButton);
                actionCell.appendChild(rejectButton);
            }

            row.appendChild(actionCell);
            leaveTable.appendChild(row);
        });

    } catch (error) {
        message.innerText = error.message;
    }
}

// Approve or reject leave
async function updateLeaveStatus(id, status) {
    try {
        const response = await fetch(
            `/api/leaves/${id}/status?status=${status}`,
            { method: "PUT" }
        );

        if (!response.ok) {
            throw new Error("Unable to update leave status");
        }

        message.innerText = "Leave status updated successfully!";
        loadLeaves();

    } catch (error) {
        message.innerText = error.message;
    }
}

// Load records when page opens
loadLeaves();
