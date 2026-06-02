import { useState, useEffect } from "react";
import { verifyOtp } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function VerifyOtp() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [otp, setOtp] = useState("");

    const email = sessionStorage.getItem("otp_email");

    useEffect(() => {
        if (!email) {
            toast.error("Session expired. Please login again.");
            navigate("/login");
        }
    }, [email, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!otp) {
            toast.error("OTP is required");
            return;
        }

        try {
            setLoading(true);

            // This returns response.data directly because of your authApi instance setup
            const res = await verifyOtp({
                email,
                otp,
            });

            const token = res?.data?.accessToken;

            if (token) {
                localStorage.setItem("token", token);
                sessionStorage.removeItem("otp_email");
                toast.success("Login successful!");

                setTimeout(() => {
                    navigate("/admin");
                }, 1500);
            } else {
                throw new Error("Token missing from server response");
            }

        } catch (error) {
            console.error("Verification Error:", error);
            toast.error(
                error.response?.data?.message ||
                "Invalid OTP"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-2xl shadow-md w-full max-w-md space-y-5"
            >
                <div>
                    <h2 className="text-2xl font-bold">Verify OTP</h2>
                    <p className="text-sm text-slate-500">
                        Enter the code sent to your email
                    </p>
                </div>

                <input
                    type="text"
                    maxLength={6} // Optional safeguard matching your generated OTP length
                    placeholder="Enter OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.trim())}
                    className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-center tracking-widest text-lg font-semibold"
                />

                <button
                    disabled={loading}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl transition duration-200 disabled:bg-blue-400"
                >
                    {loading ? "Verifying..." : "Verify OTP"}
                </button>
            </form>
        </div>
    );
}

export default VerifyOtp;