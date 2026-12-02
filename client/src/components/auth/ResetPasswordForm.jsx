import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { resetPassword } from "../../services/authService";

function ResetPasswordForm() {

    const { token } = useParams();

    const navigate = useNavigate();

    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            await resetPassword(token, password);

            alert("Password reset successful.");

            navigate("/login");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Password reset failed."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow">

            <h2 className="text-3xl font-bold mb-6">
                Reset Password
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    className="w-full border p-3 rounded mb-4"
                    required
                />

                <button
                    className="w-full bg-blue-600 text-white py-3 rounded"
                    disabled={loading}
                >
                    {loading
                        ? "Updating..."
                        : "Reset Password"}
                </button>

            </form>

        </div>

    );

}

export default ResetPasswordForm;