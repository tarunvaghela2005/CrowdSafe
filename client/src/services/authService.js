import API from "../api/axios";

// ==========================
// Register
// ==========================
export const register = (userData) => {
    return API.post("/auth/register", userData);
};

// ==========================
// Login
// ==========================
export const login = (credentials) => {
    return API.post("/auth/login", credentials);
};

// ==========================
// Google Login
// ==========================
export const googleLogin = (credential) => {
    return API.post("/auth/google", {
        credential
    });
};

// ==========================
// Forgot Password
// ==========================
export const forgotPassword = (email) => {
    return API.post("/auth/forgot-password", {
        email
    });
};

// ==========================
// Reset Password
// ==========================
export const resetPassword = (token, password) => {
    return API.post(
        `/auth/reset-password/${token}`,
        {
            password
        }
    );
};

// ==========================
// Get Logged-in User Profile
// ==========================
export const getProfile = () => {
    return API.get("/auth/profile");
};

// ==========================
// Update User Profile
// ==========================
export const updateProfile = (userData) => {
    return API.put("/auth/profile", userData);
};

// ==========================
// Logout
// ==========================
export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};