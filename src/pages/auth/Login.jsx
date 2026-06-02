import { useState } from "react";
import { loginUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    // Clean, reusable input handler
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validateForm = () => {
        if (!formData.email.trim()) {
            toast.error("Email is required");
            return false;
        }
        if (!formData.password.trim()) {
            toast.error("Password is required");
            return false;
        }
        return true;
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            setLoading(true);

            // Calls the API layer
            const res = await loginUser(formData);

            // FIXED: 'res' is already your backend's object payload
            toast.success(res?.message || "OTP sent to your email!");

            // Store email safely for the next OTP verification step
            sessionStorage.setItem("otp_email", formData.email);

            setTimeout(() => {
                navigate("/verify-otp");
            }, 1500);
        } catch (error) {
            console.error("Login component error:", error);
            toast.error(
                error.response?.data?.message ||
                "Login failed. Please check your credentials."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <form
                onSubmit={submitHandler}
                className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-5"
            >
                <div>
                    <h2 className="text-2xl font-bold">Admin Login</h2>
                    <p className="text-sm text-slate-500">
                        Enter your credentials to continue
                    </p>
                </div>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.email}
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password" // Added explicit name matching state keys
                    placeholder="Password"
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.password}
                    onChange={handleChange}
                />

                <button
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition duration-200 disabled:bg-blue-400"
                >
                    {loading ? "Sending OTP..." : "Login"}
                </button>
            </form>
        </div>
    );
}
