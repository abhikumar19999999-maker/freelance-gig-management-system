import {
    createGig,
    getAllGigs,
    deleteGig,
    updateGig
} from "./api.js";

// ----------------------
// Add Gig
// ----------------------
const gigForm = document.getElementById("gigForm");

if (gigForm) {
    gigForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const title = document.getElementById("title").value.trim();
        const clientName = document.getElementById("clientName").value.trim();
        const budget = document.getElementById("budget").value;
        const status = document.getElementById("status").value;

        try {
            const response = await createGig({
                title,
                clientName,
                budget,
                status
            });

            alert(response.message);

            gigForm.reset();

            window.location.href = "index.html";

        } catch (error) {
            alert(error.message);
        }
    });
}

// ----------------------
// Display Gigs
// ----------------------
export const displayGigs = async () => {

    const gigContainer = document.getElementById("gigContainer");

    if (!gigContainer) return;

    try {

        const response = await getAllGigs();

        gigContainer.innerHTML = "";

        response.gigs.forEach((gig) => {

            gigContainer.innerHTML += `
                <div class="gig-card">
                    <h3>${gig.title}</h3>

                    <p><strong>Client:</strong> ${gig.clientName}</p>

                    <p><strong>Budget:</strong> ₹${gig.budget}</p>

                    <p><strong>Status:</strong> ${gig.status}</p>

                    <div class="actions">

                        <button
                            class="edit-btn"
                            onclick="editGig('${gig.id}')">
                            Edit
                        </button>

                        <button
                            class="delete-btn"
                            onclick="removeGig('${gig.id}')">
                            Delete
                        </button>

                    </div>

                </div>
            `;
        });

    } catch (error) {
        gigContainer.innerHTML = `<p>${error.message}</p>`;
    }
};

// ----------------------
// Delete Gig
// ----------------------
window.removeGig = async (id) => {

    const confirmDelete = confirm("Delete this gig?");

    if (!confirmDelete) return;

    try {

        const response = await deleteGig(id);

        alert(response.message);

        displayGigs();

    } catch (error) {

        alert(error.message);

    }

};

// ----------------------
// Update Gig
// ----------------------
window.editGig = async (id) => {

    const title = prompt("Enter New Gig Title");

    const clientName = prompt("Enter Client Name");

    const budget = prompt("Enter Budget");

    const status = prompt("Enter Status");

    if (!title || !clientName || !budget || !status) return;

    try {

        const response = await updateGig(id, {
            title,
            clientName,
            budget,
            status
        });

        alert(response.message);

        displayGigs();

    } catch (error) {

        alert(error.message);

    }

};