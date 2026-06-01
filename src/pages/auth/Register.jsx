import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

import {
    FaEye,
    FaEyeSlash,
    FaUserShield,
} from "react-icons/fa";

import { registerUser } from "../../api/authApi";

export default function Register() {
    const navigate = useNavigate();

    const [loading, setLoading] =
        useState(false);

    const [showPassword, setShowPassword] =
        useState(false);

    const [formData, setFormData] =
        useState({
            username: "",
            email: "",
            password: "",
            role: "admin",
        });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value,
        });
    };

    const validateForm = () => {
        if (!formData.username.trim()) {
            toast.error(
                "Username is required"
            );
            return false;
        }

        if (!formData.email.trim()) {
            toast.error("Email is required");
            return false;
        }

        if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                formData.email
            )
        ) {
            toast.error(
                "Please enter a valid email"
            );
            return false;
        }

        if (
            formData.password.length < 6
        ) {
            toast.error(
                "Password must be at least 6 characters"
            );
            return false;
        }

        if (
            formData.username.length < 6
        ) {
            toast.error(
                "Username must be at least 6 characters"
            );
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) return;

        try {
            setLoading(true);

            const response =
                await registerUser(formData);

            toast.success(
                response.message
            );

            localStorage.setItem(
                "user",
                JSON.stringify(
                    response.data
                )
            );

            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (error) {
            console.log(error);
            toast.error(
                error?.response?.data
                    ?.errors?.join(", ") ||
                error?.response?.data
                    ?.message ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-xl overflow-hidden grid lg:grid-cols-2">
                {/* LEFT */}

                <div className="hidden lg:flex flex-col justify-center bg-blue-600 text-white p-10">
                    <FaUserShield
                        size={60}
                        className="mb-6"
                    />

                    <h1 className="text-4xl font-bold mb-4">
                        Admin Dashboard
                    </h1>

                    <p className="text-blue-100 leading-8">
                        Create an administrator
                        account to manage blog
                        posts, users, analytics,
                        and platform activities.
                    </p>
                </div>

                {/* RIGHT */}

                <div className="p-8 md:p-12">
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold">
                            Create Admin Account
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Fill in the details below
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="space-y-5"
                    >
                        {/* Username */}

                        <div>
                            <label className="block mb-2 font-medium">
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={
                                    formData.username
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="John Doe"
                                className="input"
                            />
                        </div>

                        {/* Email */}

                        <div>
                            <label className="block mb-2 font-medium">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={
                                    formData.email
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="admin@example.com"
                                className="input"
                            />
                        </div>

                        {/* Password */}

                        <div>
                            <label className="block mb-2 font-medium">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    value={
                                        formData.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="********"
                                    className="input pr-12"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                    className="absolute right-4 top-4 text-slate-500"
                                >
                                    {showPassword ? (
                                        <FaEyeSlash />
                                    ) : (
                                        <FaEye />
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Role */}
                        {/* 
                        <div>
                            <label className="block mb-2 font-medium">
                                Role
                            </label>

                            <select
                                name="role"
                                value={
                                    formData.role
                                }
                                onChange={
                                    handleChange
                                }
                                className="select"
                            >
                                <option value="admin">
                                    Admin
                                </option>

                                <option value="user">
                                    User
                                </option>
                            </select>
                        </div> */}

                        {/* Button */}

                        <button
                            disabled={loading}
                            className="btn btn-primary w-full"
                        >
                            {loading
                                ? "Creating Account..."
                                : "Register"}
                        </button>

                        <p className="text-center text-slate-600">
                            Already have an
                            account?{" "}
                            <Link
                                to="/login"
                                className="text-blue-600 font-medium"
                            >
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}
