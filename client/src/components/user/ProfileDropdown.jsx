import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile } from "../../services/userService";

function ProfileDropdown() {

    const navigate = useNavigate();

    const [open, setOpen] = useState(false);

    const [profile, setProfile] = useState({
        name: "User",
        email: "",
        profileImage: ""
    });

    const dropdownRef = useRef(null);

    // =====================================================
    // Load Profile
    // =====================================================

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const response = await getProfile();

                if (response.data.success) {

                    const user = response.data.data;

                    setProfile({
                        name: user.name || "User",
                        email: user.email || "",
                        profileImage: user.profileImage || ""
                    });

                }

            } catch (error) {

                console.error(
                    "Profile Dropdown Error:",
                    error
                );

            }

        };

        loadProfile();

    }, []);


    // =====================================================
    // Close dropdown when clicking outside
    // =====================================================

    useEffect(() => {

        const handleClickOutside = (event) => {

            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {

                setOpen(false);

            }

        };

        document.addEventListener(
            "mousedown",
            handleClickOutside
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );

        };

    }, []);


    // =====================================================
    // Navigation
    // =====================================================

    const handleNavigation = (path) => {

        setOpen(false);

        navigate(path);

    };


    // =====================================================
    // Logout
    // =====================================================

    const handleLogout = () => {

        setOpen(false);

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");

    };


    // =====================================================
    // Avatar Letter
    // =====================================================

    const avatarLetter =
        profile.name
            ? profile.name.charAt(0).toUpperCase()
            : "U";


    return (

        <div
            ref={dropdownRef}
            className="relative"
        >

            {/* =================================================
                Profile Button
            ================================================= */}

            <button
                type="button"
                onClick={() => setOpen(!open)}
                className="
                    flex
                    items-center
                    gap-2
                    rounded-full
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                    focus:ring-offset-2
                "
                title="Account menu"
            >

                {/* Avatar */}

                <div className="
                    w-10
                    h-10
                    rounded-full
                    bg-blue-600
                    text-white
                    flex
                    items-center
                    justify-center
                    font-semibold
                    text-sm
                    border-2
                    border-white
                    shadow
                    overflow-hidden
                ">

                    {profile.profileImage ? (

                        <img
                            src={profile.profileImage}
                            alt="Profile"
                            className="
                                w-full
                                h-full
                                object-cover
                            "
                        />

                    ) : (

                        avatarLetter

                    )}

                </div>

            </button>


            {/* =================================================
                Dropdown
            ================================================= */}

            {open && (

                <div className="
                    absolute
                    right-0
                    top-12
                    z-[9999]
                    w-80
                    bg-white
                    rounded-xl
                    border
                    border-gray-200
                    shadow-2xl
                    overflow-hidden
                ">


                    {/* =================================================
                        User Information
                    ================================================= */}

                    <div className="
                        px-4
                        py-4
                        bg-gray-50
                    ">

                        <div className="
                            flex
                            items-center
                            gap-3
                        ">

                            {/* Avatar */}

                            <div className="
                                w-11
                                h-11
                                rounded-full
                                bg-blue-600
                                text-white
                                flex
                                items-center
                                justify-center
                                font-bold
                                overflow-hidden
                                flex-shrink-0
                            ">

                                {profile.profileImage ? (

                                    <img
                                        src={profile.profileImage}
                                        alt="Profile"
                                        className="
                                            w-full
                                            h-full
                                            object-cover
                                        "
                                    />

                                ) : (

                                    avatarLetter

                                )}

                            </div>


                            {/* Name + Email */}

                            <div className="
                                min-w-0
                            ">

                                <p className="
                                    font-semibold
                                    text-gray-900
                                    truncate
                                ">

                                    {profile.name}

                                </p>

                                <p className="
                                    text-sm
                                    text-gray-500
                                    truncate
                                ">

                                    {profile.email}

                                </p>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        Main Menu
                    ================================================= */}

                    <div className="
                        py-2
                        border-t
                        border-gray-200
                    ">


                        {/* My Profile */}

                        <button
                            type="button"
                            onClick={() =>
                                handleNavigation("/profile")
                            }
                            className="
                                w-full
                                flex
                                items-center
                                gap-3
                                px-4
                                py-3
                                text-left
                                text-gray-700
                                hover:bg-gray-100
                                transition
                            "
                        >

                            <span className="text-lg">
                                👤
                            </span>

                            <span className="text-sm font-medium">
                                My Profile
                            </span>

                        </button>


                        {/* Report History */}

                        <button
                            type="button"
                            onClick={() =>
                                handleNavigation("/report-history")
                            }
                            className="
                                w-full
                                flex
                                items-center
                                gap-3
                                px-4
                                py-3
                                text-left
                                text-gray-700
                                hover:bg-gray-100
                                transition
                            "
                        >

                            <span className="text-lg">
                                📄
                            </span>

                            <span className="text-sm font-medium">
                                My Report History
                            </span>

                        </button>


                        {/* Report Incident */}

                        <button
                            type="button"
                            onClick={() =>
                                handleNavigation("/report")
                            }
                            className="
                                w-full
                                flex
                                items-center
                                gap-3
                                px-4
                                py-3
                                text-left
                                text-gray-700
                                hover:bg-gray-100
                                transition
                            "
                        >

                            <span className="text-lg">
                                🚨
                            </span>

                            <span className="text-sm font-medium">
                                Report New Incident
                            </span>

                        </button>


                        {/* Live Incidents */}

                        <button
                            type="button"
                            onClick={() =>
                                handleNavigation("/user-dashboard")
                            }
                            className="
                                w-full
                                flex
                                items-center
                                gap-3
                                px-4
                                py-3
                                text-left
                                text-gray-700
                                hover:bg-gray-100
                                transition
                            "
                        >

                            <span className="text-lg">
                                🗺️
                            </span>

                            <span className="text-sm font-medium">
                                Live Incidents
                            </span>

                        </button>

                    </div>


                    {/* =================================================
                        Settings
                    ================================================= */}

                    <div className="
                                border-t
                                border-gray-200
                                py-2
                            ">

                        <button
                            type="button"
                            onClick={() =>
                                handleNavigation("/settings")
                            }
                            className="
                                    w-full
                                    flex
                                    items-center
                                    gap-3
                                    px-4
                                    py-3
                                    text-left
                                    text-gray-700
                                    hover:bg-gray-100
                                    transition
                                "
                        >

                            <span className="text-lg">
                                ⚙️
                            </span>

                            <span className="text-sm font-medium">
                                Settings
                            </span>

                        </button>

                    </div>

                    {/* =================================================
                        Logout
                    ================================================= */}

                    <div className="
                        border-t
                        border-gray-200
                        py-2
                    ">

                        <button
                            type="button"
                            onClick={handleLogout}
                            className="
                                w-full
                                flex
                                items-center
                                gap-3
                                px-4
                                py-3
                                text-left
                                text-red-600
                                hover:bg-red-50
                                transition
                            "
                        >

                            <span className="text-lg">
                                🚪
                            </span>

                            <span className="text-sm font-medium">
                                Sign out
                            </span>

                        </button>

                    </div>

                </div>

            )}

        </div>

    );

}

export default ProfileDropdown;