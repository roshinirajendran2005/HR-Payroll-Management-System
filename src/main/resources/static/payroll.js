
const payrollForm = document.getElementById("payrollForm");
const payrollBody = document.getElementById("payrollBody");
const message = document.getElementById("message");

// Generate Payroll
payrollForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const payrollData = {
        employeeId: Number(document.getElementById("employeeId").value),
        payrollMonth: Number(document.getElementById("payrollMonth").value),
        payrollYear: Number(document.getElementById("payrollYear").value)
    };

    try {
        const response = await fetch("/api/payroll", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(payrollData)
        });

        if (!response.ok) {
            let errorMessage = "Payroll generation failed. Please try again.";

            if (response.status === 404) {
                errorMessage = "Employee not found. Please enter a valid Employee ID.";
            } else if (response.status === 409) {
                errorMessage = "Payroll already generated for this month.";
            } else if (response.status === 400) {
                errorMessage = "Invalid payroll details. Please check your inputs.";
            } else if (response.status === 401 || response.status === 403) {
                errorMessage = "You are not authorized to generate payroll.";
            }

            throw new Error(errorMessage);
        }

        message.innerText = "Payroll generated successfully!";
        message.style.color = "green";

        payrollForm.reset();

        await loadPayroll();

    } catch (error) {
        message.innerText = error.message;
        message.style.color = "red";
    }
});


// Load Payroll Records
async function loadPayroll() {

    try {
        const response = await fetch("/api/payroll");

        if (!response.ok) {
            throw new Error("Unable to load payroll records");
        }

        const payrollList = await response.json();

        payrollBody.innerHTML = "";

        payrollList.forEach(payroll => {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${payroll.id}</td>
                <td>${payroll.employee.id}</td>
                <td>${payroll.employee.employeeName}</td>
                <td>${payroll.payrollMonth}</td>
                <td>${payroll.payrollYear}</td>
                <td>${payroll.basicSalary}</td>
                <td>${payroll.allowances}</td>
                <td>${payroll.deductions}</td>
                <td>${payroll.netSalary}</td>
                <td>${payroll.generatedDate}</td>
                <td>
                    <button onclick="viewSalarySlip(${payroll.id})">
                        View Salary Slip
                    </button>

                    <button onclick="deletePayroll(${payroll.id})">
                        Delete
                    </button>
                </td>
            `;

            payrollBody.appendChild(row);
        });

    } catch (error) {
        message.innerText = error.message;
        message.style.color = "red";
    }
}


// View Salary Slip
async function viewSalarySlip(id) {

    try {
        const response = await fetch("/api/payroll/" + id);

        if (!response.ok) {
            throw new Error("Unable to load salary slip");
        }

        const payroll = await response.json();

        const monthNames = [
            "January", "February", "March", "April",
            "May", "June", "July", "August",
            "September", "October", "November", "December"
        ];

        const employee = payroll.employee;

        const salaryWindow = window.open("", "_blank");

        if (!salaryWindow) {
            throw new Error("Please allow pop-ups to view the salary slip");
        }

        salaryWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Employee Salary Slip</title>

                <style>
                    body {
                        font-family: Arial, sans-serif;
                        padding: 30px;
                    }

                    .slip {
                        max-width: 650px;
                        margin: auto;
                        border: 1px solid #333;
                        padding: 25px;
                    }

                    h2, h3 {
                        text-align: center;
                    }

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 20px;
                    }

                    th, td {
                        border: 1px solid #999;
                        padding: 12px;
                        text-align: left;
                    }

                    .total {
                        font-weight: bold;
                    }

                    button {
                        margin-top: 20px;
                        padding: 10px 20px;
                        cursor: pointer;
                    }

                    @media print {
                        button {
                            display: none;
                        }
                    }
                </style>
            </head>

            <body>
                <div class="slip">

                    <h2>HR & Payroll Management System</h2>
                    <h3>Employee Salary Slip</h3>

                    <p><b>Employee ID:</b> ${employee.id}</p>
                    <p><b>Employee Name:</b> ${employee.employeeName}</p>
                    <p><b>Department:</b> ${employee.department || "-"}</p>
                    <p><b>Designation:</b> ${employee.designation || "-"}</p>

                    <p><b>Payroll Month:</b>
                        ${monthNames[payroll.payrollMonth - 1]}
                    </p>

                    <p><b>Payroll Year:</b> ${payroll.payrollYear}</p>
                    <p><b>Generated Date:</b> ${payroll.generatedDate}</p>

                    <table>
                        <tr>
                            <th>Description</th>
                            <th>Amount (₹)</th>
                        </tr>

                        <tr>
                            <td>Basic Salary</td>
                            <td>${payroll.basicSalary}</td>
                        </tr>

                        <tr>
                            <td>Allowances</td>
                            <td>${payroll.allowances}</td>
                        </tr>

                        <tr>
                            <td>Deductions</td>
                            <td>${payroll.deductions}</td>
                        </tr>

                        <tr class="total">
                            <td>Net Salary</td>
                            <td>₹${payroll.netSalary}</td>
                        </tr>
                    </table>

                    <button onclick="window.print()">
                        Print Salary Slip
                    </button>

                </div>
            </body>
            </html>
        `);

        salaryWindow.document.close();

    } catch (error) {
        message.innerText = error.message;
        message.style.color = "red";
    }
}


// Delete Payroll
async function deletePayroll(id) {

    if (!confirm("Are you sure you want to delete this payroll record?")) {
        return;
    }

    try {
        const response = await fetch("/api/payroll/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete payroll.");
        }

        message.innerText = "Payroll deleted successfully!";
        message.style.color = "green";

        await loadPayroll();

    } catch (error) {
        message.innerText = error.message;
        message.style.color = "red";
    }
}


// Load records when page opens
loadPayroll();
