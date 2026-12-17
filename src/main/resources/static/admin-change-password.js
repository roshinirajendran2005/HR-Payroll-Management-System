
const form = document.getElementById("changePasswordForm");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const currentPassword =
        document.getElementById("currentPassword").value;

    const newPassword =
        document.getElementById("newPassword").value;

    const confirmPassword =
        document.getElementById("confirmPassword").value;

    message.textContent = "";

    if (newPassword.length < 8) {
        message.style.color = "red";
        message.textContent =
            "New password must contain at least 8 characters.";
        return;
    }

    if (newPassword !== confirmPassword) {
        message.style.color = "red";
        message.textContent =
            "New password and confirmation do not match.";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Updating...";

    try {

        const response = await fetch("/api/auth/change-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                currentPassword: currentPassword,
                newPassword: newPassword,
                confirmPassword: confirmPassword
            })
        });

        const result = await response.text();

        if (response.ok) {

            message.style.color = "green";
            message.textContent = result;

            form.reset();

        } else {

            message.style.color = "red";
            message.textContent = result;

        }

    } catch (error) {

        message.style.color = "red";
        message.textContent =
            "Unable to connect to the server. Please try again.";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Update Password";

    }

});
