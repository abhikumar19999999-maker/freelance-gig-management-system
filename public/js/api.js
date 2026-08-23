const BASE_URL = window.location.origin + "/api";

const getToken = () => localStorage.getItem("token");

const request = async (endpoint, method = "GET", data = null) => {
    const options = {
        method,
        headers: {
            "Content-Type": "application/json"
        }
    };

    const token = getToken();
    if (token) {
        options.headers.Authorization = `Bearer ${token}`;
    }

    if (data !== null) {
        options.body = JSON.stringify(data);
    }

    const response = await fetch(`${BASE_URL}${endpoint}`, options);

    let result;
    try {
        result = await response.json();
    } catch {
        result = { message: "Server returned an invalid response" };
    }

    if (!response.ok) {
        if (response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        }
        throw new Error(result.message || "Something went wrong");
    }

    return result;
};

export const registerUser = (userData) =>
    request("/auth/register", "POST", userData);

export const loginUser = (loginData) =>
    request("/auth/login", "POST", loginData);

export const getAllGigs = () => request("/gigs");
export const getGigById = (id) => request(`/gigs/${id}`);
export const createGig = (gigData) => request("/gigs", "POST", gigData);
export const updateGig = (id, gigData) => request(`/gigs/${id}`, "PUT", gigData);
export const deleteGig = (id) => request(`/gigs/${id}`, "DELETE");
