import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, updateProfile, getMyReports } from "../../services/userService";
import ChangePasswordModal from "./ChangePasswordModal";
import CameraCaptureModal from "../reports/CameraCaptureModal";

function ProfileForm() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        phone: "",
        dateOfBirth: "",
        role: "",
        profileImage: ""
    });

    const [stats, setStats] = useState({
        total: 0,
        verified: 0,
        pending: 0
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            const response = await getProfile();
            const user = response.data.data;

            setProfile({
                name: user.name || "",
                email: user.email || "",
                phone: user.phone || "",
                dateOfBirth: user.dateOfBirth ? user.dateOfBirth.substring(0, 10) : "",
                role: user.role || "",
                profileImage: user.profileImage || ""
            });

            // Fetch user report stats
            const reportsRes = await getMyReports();
            const userReports = reportsRes.data.data || [];
            setStats({
                total: userReports.length,
                verified: userReports.filter((r) => r.status === "Verified").length,
                pending: userReports.filter((r) => r.status === "Pending").length
            });
        } catch (error) {
            console.error("Profile Load Error:", error);
            setMessage("Failed to load profile.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProfile((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            setSaving(true);
            setMessage("");

            const response = await updateProfile({
                name: profile.name,
                phone: profile.phone,
                dateOfBirth: profile.dateOfBirth,
                profileImage: profile.profileImage
            });

            setMessage(response.data.message || "Profile updated successfully");
            await fetchProfile();
        } catch (error) {
            console.error("Profile Update Error:", error);
            setMessage(error.response?.data?.message || "Profile update failed.");
        } finally {
            setSaving(false);
        }
    };

    const handleAvatarFile = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfile((prev) => ({ ...prev, profileImage: reader.result }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleCameraAvatar = (file, dataUrl) => {
        setProfile((prev) => ({ ...prev, profileImage: dataUrl }));
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <div className="text-slate-500 font-medium animate-pulse flex items-center gap-2">
                    🛡️ Loading profile details...
                </div>
            </div>
        );
    }

    const avatarLetter = profile.name ? profile.name.charAt(0).toUpperCase() : "U";

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            {/* Glassmorphism Profile Header Card */}
            <div className="glass-card rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 dark:border-slate-800">
                {/* Banner Gradient */}
                <div className="h-40 bg-gradient-to-r from-blue-700 via-indigo-600 to-cyan-500 relative">
                    <div className="absolute right-6 top-6 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold uppercase tracking-wider">
                        {profile.role || "User Account"}
                    </div>
                </div>

                {/* Main Profile Info */}
                <div className="px-8 pb-8">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5 -mt-16 mb-6">
                        {/* Avatar & Change Picture Button */}
                        <div className="relative group">
                            <div className="w-28 h-28 rounded-2xl border-4 border-white dark:border-slate-900 bg-blue-100 dark:bg-slate-800 flex items-center justify-center text-blue-700 dark:text-blue-400 text-4xl font-extrabold shadow-xl overflow-hidden">
                                {profile.profileImage ? (
                                    <img src={profile.profileImage} alt="Profile Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    avatarLetter
                                )}
                            </div>

                            <div className="mt-2 flex gap-2">
                                <label className="cursor-pointer bg-slate-800 hover:bg-slate-900 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg transition shadow">
                                    🖼️ Upload
                                    <input type="file" accept="image/*" onChange={handleAvatarFile} className="hidden" />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setIsCameraOpen(true)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-semibold px-2.5 py-1 rounded-lg transition shadow"
                                >
                                    📸 Snap
                                </button>
                            </div>
                        </div>

                        {/* Name & Title */}
                        <div className="flex-1 pb-1">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{profile.name || "User"}</h2>
                            <p className="text-slate-500 text-sm">{profile.email}</p>
                        </div>

                        {/* Security Action Button */}
                        <div>
                            <button
                                type="button"
                                onClick={() => setIsPasswordModalOpen(true)}
                                className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white rounded-xl font-semibold text-xs transition border border-slate-300 dark:border-slate-700 flex items-center gap-2 shadow-sm"
                            >
                                🔐 Change Password
                            </button>
                        </div>
                    </div>

                    {/* Stats Summary Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <div className="p-4 bg-blue-50/80 dark:bg-blue-950/30 rounded-2xl border border-blue-200 dark:border-blue-900">
                            <p className="text-xs text-blue-600 dark:text-blue-400 font-semibold uppercase">Total Reports</p>
                            <p className="text-2xl font-extrabold text-blue-900 dark:text-blue-200 mt-1">{stats.total}</p>
                        </div>
                        <div className="p-4 bg-emerald-50/80 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-900">
                            <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold uppercase">Verified Incidents</p>
                            <p className="text-2xl font-extrabold text-emerald-900 dark:text-emerald-200 mt-1">{stats.verified}</p>
                        </div>
                        <div className="p-4 bg-indigo-50/80 dark:bg-indigo-950/30 rounded-2xl border border-indigo-200 dark:border-indigo-900">
                            <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold uppercase">Safety Badge</p>
                            <p className="text-sm font-bold text-indigo-900 dark:text-indigo-200 mt-1">🛡️ Active Contributor</p>
                        </div>
                    </div>

                    {/* Edit Form */}
                    <form onSubmit={handleUpdate} className="mt-8 space-y-5">
                        <h3 className="text-base font-bold text-slate-800 dark:text-white border-b pb-2 border-slate-200 dark:border-slate-800">
                            Personal Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={profile.name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-800 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    Email Address (Read-only)
                                </label>
                                <input
                                    type="email"
                                    value={profile.email}
                                    disabled
                                    className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 rounded-xl text-slate-500 text-sm cursor-not-allowed font-medium"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={profile.phone}
                                    onChange={handleChange}
                                    placeholder="Enter phone number"
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-800 dark:text-white"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                                    Date of Birth
                                </label>
                                <input
                                    type="date"
                                    name="dateOfBirth"
                                    value={profile.dateOfBirth}
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-medium text-slate-800 dark:text-white"
                                />
                            </div>
                        </div>

                        {message && (
                            <div
                                className={`p-4 rounded-xl text-xs font-semibold border ${
                                    message.toLowerCase().includes("failed") || message.toLowerCase().includes("error")
                                        ? "bg-red-50 text-red-600 border-red-200"
                                        : "bg-emerald-50 text-emerald-600 border-emerald-200"
                                }`}
                            >
                                {message}
                            </div>
                        )}

                        <div className="flex flex-col sm:flex-row justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                            <button
                                type="submit"
                                disabled={saving}
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-sm rounded-xl transition shadow-lg shadow-blue-500/25"
                            >
                                {saving ? "Saving Changes..." : "✓ Save Changes"}
                            </button>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="px-6 py-3 border border-red-300 dark:border-red-800 text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30 font-bold text-sm rounded-xl transition"
                            >
                                🚪 Logout
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            {/* Modals */}
            <ChangePasswordModal
                isOpen={isPasswordModalOpen}
                onClose={() => setIsPasswordModalOpen(false)}
            />

            <CameraCaptureModal
                isOpen={isCameraOpen}
                onClose={() => setIsCameraOpen(false)}
                onCapture={handleCameraAvatar}
            />
        </div>
    );
}

export default ProfileForm;