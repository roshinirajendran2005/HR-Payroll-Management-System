
const form = document.getElementById("forgotPasswordForm");
const message = document.getElementById("message");
const resetButton = document.getElementById("resetButton");

form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const newPassword = document.getElementById("newPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    message.textContent = "";

    if (newPassword.length < 8) {
        message.style.color = "red";
        message.textContent =
            "Password must contain at least 8 characters.";
        return;
    }

    if (newPassword !== confirmPassword) {
        message.style.color = "red";
        message.textContent =
            "Passwords do not match.";
        return;
    }

    resetButton.disabled = true;
    resetButton.textContent = "Updating...";

    try {
        const response = await fetch("/api/auth/forgot-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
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
            "Unable to connect to the server.";
    } finally {
        resetButton.disabled = false;
        resetButton.textContent = "Reset Password";
    }
});
