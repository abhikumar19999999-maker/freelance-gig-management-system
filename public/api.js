const BASE_URL = "http://localhost:5000/api";

// Get JWT token from localStorage
const getToken = () => localStorage.getItem("token");

// Common request function
const request = async (endpoint, method = "GET", data = null) => {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    // Add JWT token if available
    const token = getToken();
    if (token) {
        options.headers["Authorization"] = `Bearer ${token}`;
    }

    // Attach request body
    if (data) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, options);
    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
    }

    return result;
};

// Authentication APIs
export const registerUser = (userData) =>
    request("/auth/register", "POST", userData);

export const loginUser = (loginData) =>
    request("/auth/login", "POST", loginData);

// Gig APIs
export const getAllGigs = () =>
    request("/gigs");

export const getGigById = (id) =>
    request(`/gigs/${id}`);

export const createGig = (gigData) =>
    request("/gigs", "POST", gigData);

export const updateGig = (id, gigData) =>
    request(`/gigs/${id}`, "PUT", gigData);

export const deleteGig = (id) =>
    request(`/gigs/${id}`, "DELETE");