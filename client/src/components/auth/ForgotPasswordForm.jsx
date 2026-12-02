import { useState } from "react";
import { Link } from "react-router-dom";
import { forgotPassword } from "../../services/authService";

function ForgotPasswordForm() {

    const [email, setEmail] = useState("");

    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const response =
                await forgotPassword(email);

            setMessage(response.data.message);

        } catch (error) {

            setMessage(
                error.response?.data?.message ||
                "Failed to send reset email."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="max-w-md mx-auto bg-white p-8 rounded-xl shadow">

            <h2 className="text-3xl font-bold mb-6">
                Forgot Password
            </h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                    className="w-full border p-3 rounded mb-4"
                    required
                />

                <button
                    className="w-full bg-blue-600 text-white py-3 rounded"
                    disabled={loading}
                >
                    {loading
                        ? "Sending..."
                        : "Send Reset Link"}
                </button>

            </form>

            {message && (

                <p className="mt-4 text-green-600">

                    {message}

                </p>

            )}

            <Link
                to="/login"
                className="block mt-5 text-blue-600"
            >
                Back to Login
            </Link>

        </div>

    );

}

export default ForgotPasswordForm;