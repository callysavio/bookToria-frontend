import { useState } from "react";
import { loginUser } from "../../api/authApi";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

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
            const response = await loginUser(formData);
            toast.success(response.message);

            localStorage.setItem(
                "email",
                formData.email
            );

            setTimeout(() =>
                navigate("/verify-otp"), 3002
            )
        } catch (error) {
            console.log(error);
            toast.error(
                error?.response?.data
                    ?.errors?.join(", ") ||
                error?.response?.data
                    ?.message ||
                error.message ||
                "Login failed"
            );
        }
    };

    return (
        <div className="min-h-screen flex justify-center items-center">
            <form
                onSubmit={submitHandler}
                className="bg-white p-6 rounded-lg shadow w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-4">
                    Login
                </h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="border p-3 w-full mb-4"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            email: e.target.value,
                        })
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="border p-3 w-full mb-4"
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            password: e.target.value,
                        })
                    }
                />

                <button className="bg-black text-white px-4 py-3 rounded w-full">
                    Login
                </button>
            </form>
        </div>
    );
}
