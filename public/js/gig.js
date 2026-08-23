import { createGig, getAllGigs, deleteGig, updateGig } from "./api.js";

const getCurrentUser = () => {
    try { return JSON.parse(localStorage.getItem("user") || "null"); } catch { return null; }
};

const requireLogin = () => {
    if (!localStorage.getItem("token")) {
        window.location.href = "login.html";
        return false;
    }
    return true;
};

const escapeHTML = (value) => String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const gigForm = document.getElementById("gigForm");
if (gigForm) {
    if (!requireLogin()) {
        gigForm.querySelectorAll("input, select, button").forEach((el) => { el.disabled = true; });
    }

    gigForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        if (!requireLogin()) return;

        const title = document.getElementById("title").value.trim();
        const clientName = document.getElementById("clientName").value.trim();
        const budget = document.getElementById("budget").value;
        const status = document.getElementById("status").value;

        try {
            const response = await createGig({ title, clientName, budget, status });
            alert(response.message);
            gigForm.reset();
            window.location.href = "index.html";
        } catch (error) { alert(error.message); }
    });
}

export const displayGigs = async () => {
    const gigContainer = document.getElementById("gigContainer");
    if (!gigContainer) return;

    try {
        const response = await getAllGigs();
        const currentUser = getCurrentUser();
        gigContainer.innerHTML = "";

        if (!response.gigs.length) {
            gigContainer.innerHTML = "<p>No gigs available yet.</p>";
            return;
        }

        response.gigs.forEach((gig) => {
            const isOwner = currentUser && gig.createdBy === currentUser.id;
            const actions = isOwner ? `
                <div class="actions">
                    <button class="edit-btn" onclick="editGig('${escapeHTML(gig.id)}')">Edit</button>
                    <button class="delete-btn" onclick="removeGig('${escapeHTML(gig.id)}')">Delete</button>
                </div>` : "";

            gigContainer.insertAdjacentHTML("beforeend", `
                <div class="gig-card">
                    <h3>${escapeHTML(gig.title)}</h3>
                    <p><strong>Client:</strong> ${escapeHTML(gig.clientName)}</p>
                    <p><strong>Budget:</strong> ₹${escapeHTML(gig.budget)}</p>
                    <p><strong>Status:</strong> ${escapeHTML(gig.status)}</p>
                    ${actions}
                </div>
            `);
        });
    } catch (error) {
        gigContainer.textContent = error.message;
    }
};

window.removeGig = async (id) => {
    if (!requireLogin()) return;
    if (!confirm("Delete this gig?")) return;
    try {
        const response = await deleteGig(id);
        alert(response.message);
        await displayGigs();
    } catch (error) { alert(error.message); }
};

window.editGig = async (id) => {
    if (!requireLogin()) return;

    const title = prompt("Enter new gig title");
    if (title === null) return;
    const clientName = prompt("Enter client name");
    if (clientName === null) return;
    const budget = prompt("Enter budget");
    if (budget === null) return;
    const status = prompt("Enter status: Pending, In Progress, or Completed");
    if (status === null) return;

    try {
        const response = await updateGig(id, { title, clientName, budget, status });
        alert(response.message);
        await displayGigs();
    } catch (error) { alert(error.message); }
};
