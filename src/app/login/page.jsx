"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function LoginPage() {
    const [form, setForm] = useState({ email: "", password: "" });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Login submitted!"); // می‌توانی auth واقعی اضافه کنی
    };

    return (
        <section className="flex items-center justify-center min-h-screen bg-blue-200 dark:bg-gray-900 px-4">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 w-full max-w-sm"
            >
                <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">
                    Welcome Back
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Email */}
                    <div>
                        <label className="block mb-1 text-sm font-medium dark:text-gray-200">
                            Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            className="w-full p-3 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="block mb-1 text-sm font-medium dark:text-gray-200">
                            Password
                        </label>
                        <input
                            type="password"
                            name="password"
                            value={form.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            className="w-full p-3 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                            required
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm"
                    >
                        Login
                    </button>
                </form>

                {/* Forgot password & Signup */}
                <div className="mt-4 flex justify-between text-xs dark:text-gray-300">
                    <Link
                        href="/forgot-password"
                        className="hover:text-cyan-600 transition-colors duration-200"
                    >
                        Forgot Password?
                    </Link>
                    <Link
                        href="/signup"
                        className="hover:text-cyan-600 font-semibold transition-colors duration-200"
                    >
                        Sign Up
                    </Link>
                </div>

                {/* Optional: Divider */}
                <div className="mt-6 flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs">
                    or continue with
                </div>

                {/* Optional: Social Login Buttons */}
                <div className="mt-3 flex justify-center gap-3">
                    <button className="p-2 rounded-full border hover:bg-gray-100 dark:hover:bg-gray-700 transition text-xs">
                        Google
                    </button>
                    <button className="p-2 rounded-full border hover:bg-gray-100 dark:hover:bg-gray-700 transition text-xs">
                        GitHub
                    </button>
                </div>
            </motion.div>
        </section>
    );
}
