import { registerUser, loginUser } from "./api.js";

// ----------------------
// Register
// ----------------------
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        try {
            const response = await registerUser({
                name,
                email,
                password
            });

            alert(response.message);

            registerForm.reset();

            window.location.href = "login.html";

        } catch (error) {
            alert(error.message);
        }
    });
}

// ----------------------
// Login
// ----------------------
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value.trim();

        try {
            const response = await loginUser({
                email,
                password
            });

            // Save JWT Token
            localStorage.setItem("token", response.token);

            // Save User
            localStorage.setItem(
                "user",
                JSON.stringify(response.user)
            );

            alert(response.message);

            window.location.href = "index.html";

        } catch (error) {
            alert(error.message);
        }
    });
}