
document.addEventListener("DOMContentLoaded", () => {

    const tableBody = document.getElementById("activityTableBody");
    const message = document.getElementById("message");
    const refreshBtn = document.getElementById("refreshBtn");

    async function loadActivities() {

        tableBody.innerHTML = `
            <tr>
                <td colspan="5">Loading activities...</td>
            </tr>
        `;

        message.textContent = "";

        try {
            const response = await fetch("/api/admin/activity-logs");

            if (!response.ok) {
                throw new Error("Unable to load activity logs");
            }

            const activities = await response.json();

            tableBody.innerHTML = "";

            if (activities.length === 0) {
                tableBody.innerHTML = `
                    <tr>
                        <td colspan="5">No activities found.</td>
                    </tr>
                `;
                return;
            }

            activities.forEach(activity => {

                const row = document.createElement("tr");

                const values = [
                    activity.id,
                    activity.adminEmail,
                    activity.action,
                    activity.description,
                    activity.createdAt
                        ? new Date(activity.createdAt).toLocaleString()
                        : "-"
                ];

                values.forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value ?? "-";
                    row.appendChild(cell);
                });

                tableBody.appendChild(row);
            });

        } catch (error) {
            console.error(error);
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5">Failed to load activities.</td>
                </tr>
            `;
            message.textContent = error.message;
        }
    }

    refreshBtn.addEventListener("click", loadActivities);

    loadActivities();
});
