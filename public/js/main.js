import { displayGigs } from "./gig.js";

document.addEventListener("DOMContentLoaded", async () => {
    const nav = document.querySelector("nav");
    const token = localStorage.getItem("token");
    let user = null;
    try { user = JSON.parse(localStorage.getItem("user") || "null"); } catch { user = null; }

    if (nav) {
        nav.innerHTML = `
            <a href="index.html">Home</a>
            ${token ? '<a href="addGig.html">Add Gig</a>' : ''}
            ${token ? `<span class="welcome">Hi, ${String(user?.name || "User").replace(/[<>]/g, "")}</span><button id="logoutBtn" type="button">Logout</button>` : '<a href="login.html">Login</a><a href="register.html">Register</a>'}
        `;

        document.getElementById("logoutBtn")?.addEventListener("click", () => {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "index.html";
        });
    }

    await displayGigs();
});
