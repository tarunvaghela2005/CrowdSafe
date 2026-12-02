import API from "../api/axios";

const token = () =>
    localStorage.getItem("token");

// ==========================
// Get Categories
// ==========================
export const getCategories = () =>
    API.get("/categories");

// ==========================
// Create Category
// ==========================
export const createCategory = (data) =>
    API.post(
        "/categories",
        data,
        {
            headers: {
                Authorization: `Bearer ${token()}`
            }
        }
    );