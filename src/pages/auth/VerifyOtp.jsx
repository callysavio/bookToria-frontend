
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { verifyOtp } from "../../api/authApi";

function VerifyOtp() {
    const navigate = useNavigate();
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const email = localStorage.getItem("email") || "";

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!email) {
            toast.error("Login again before verifying OTP");
            navigate("/login");
            return;
        }

        if (!otp.trim()) {
            toast.error("OTP is required");
            return;
        }

        try {
            setLoading(true);
            const response = await verifyOtp({
                email,
                otp: otp.trim(),
            });
            const token = response?.data?.accessToken;

            if (!token) {
                toast.error("OTP verified, but no token was returned");
                return;
            }

            localStorage.setItem("token", token);
            toast.success(response.message || "OTP verified");
            navigate("/admin");
        } catch (error) {
            console.log(error);
            toast.error(
                error?.response?.data
                    ?.message ||
                "OTP verification failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
            >
                <h1 className="text-3xl font-bold mb-2">Verify OTP</h1>
                <p className="text-slate-500 mb-6">
                    Enter the code sent to {email || "your email"}.
                </p>

                <div className="mb-5">
                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                        Enter OTP
                    </label>
                    <input
                        type="text"
                        id="otp"
                        name="otp"
                        value={otp}
                        onChange={(event) => setOtp(event.target.value)}
                        className="input mt-1"
                    />
                </div>

                <button
                    className="btn btn-primary w-full"
                    disabled={loading}
                >
                    {loading ? "Verifying..." : "Verify OTP"}
                </button>
            </form>
        </div>
    )
}

export default VerifyOtp
