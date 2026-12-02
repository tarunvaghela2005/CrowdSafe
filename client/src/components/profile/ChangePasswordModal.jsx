import { useState } from "react";
import { changePassword } from "../../services/userService";
import { forgotPassword } from "../../services/authService";

function ChangePasswordModal({ isOpen, onClose }) {
    const [passwords, setPasswords] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [loading, setLoading] = useState(false);
    const [forgotLoading, setForgotLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (passwords.newPassword !== passwords.confirmPassword) {
            setError("New passwords do not match.");
            return;
        }

        if (passwords.newPassword.length < 6) {
            setError("New password must be at least 6 characters long.");
            return;
        }

        try {
            setLoading(true);
            const response = await changePassword({
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword
            });

            setSuccess(response.data?.message || "Password updated successfully!");
            setPasswords({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });

            setTimeout(() => {
                onClose();
                setSuccess("");
            }, 1800);
        } catch (err) {
            console.error("Change Password Error:", err);
            setError(
                err.response?.data?.message || "Failed to update password. Please check your current password."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleForgotCurrentPassword = async () => {
        setError("");
        setSuccess("");

        try {
            setForgotLoading(true);
            const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
            if (!storedUser.email) {
                setError("Could not find registered user email. Please try logging out and in again.");
                return;
            }

            await forgotPassword(storedUser.email);
            setSuccess(`A password reset link has been sent to ${storedUser.email}. Please check your email inbox!`);
        } catch (err) {
            console.error("Forgot password trigger error:", err);
            setError(err.response?.data?.message || "Error sending password reset email.");
        } finally {
            setForgotLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        🔐 Change Password
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xl font-bold p-1"
                    >
                        ✕
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {error && (
                        <div className="p-3 bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 rounded-xl text-xs border border-red-200 dark:border-red-800 font-semibold">
                            ⚠️ {error}
                        </div>
                    )}

                    {success && (
                        <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-300 rounded-xl text-xs border border-emerald-200 dark:border-emerald-800 font-semibold leading-relaxed">
                            ✓ {success}
                        </div>
                    )}

                    <div>
                        <div className="flex items-center justify-between mb-1">
                            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                                Current Password
                            </label>
                            <button
                                type="button"
                                onClick={handleForgotCurrentPassword}
                                disabled={forgotLoading}
                                className="text-[11px] text-blue-600 dark:text-cyan-400 font-bold hover:underline"
                            >
                                {forgotLoading ? "Sending email..." : "Forgot Current Password?"}
                            </button>
                        </div>
                        <input
                            type="password"
                            name="currentPassword"
                            value={passwords.currentPassword}
                            onChange={handleChange}
                            placeholder="Enter current password"
                            required
                            className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            New Password
                        </label>
                        <input
                            type="password"
                            name="newPassword"
                            value={passwords.newPassword}
                            onChange={handleChange}
                            placeholder="Enter new password (min. 6 chars)"
                            required
                            className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                            Confirm New Password
                        </label>
                        <input
                            type="password"
                            name="confirmPassword"
                            value={passwords.confirmPassword}
                            onChange={handleChange}
                            placeholder="Re-enter new password"
                            required
                            className="w-full px-4 py-2.5 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                        />
                    </div>

                    <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-100 dark:border-slate-800">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium text-sm transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold text-sm transition shadow-lg shadow-blue-500/20"
                        >
                            {loading ? "Updating..." : "Update Password"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ChangePasswordModal;
