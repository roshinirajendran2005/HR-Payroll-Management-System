
document.getElementById("registerForm").addEventListener("submit", async function(event) {

    event.preventDefault();

    const user = {
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        password: document.getElementById("password").value
    };

    const message = document.getElementById("message");

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const result = await response.text();

        if (!response.ok) {
            throw new Error(result);
        }

        message.textContent = result;
        message.style.color = "green";

        document.getElementById("registerForm").reset();

    } catch (error) {
        message.textContent = error.message;
        message.style.color = "red";
    }
});
