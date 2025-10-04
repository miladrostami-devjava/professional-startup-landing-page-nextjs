"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function SignUpPage() {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [mounted, setMounted] = useState(false); // برای Hydration

    useEffect(() => setMounted(true), []);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Account created for ${form.name}`);
    };

    if (!mounted) return null; // تا Hydration کامل نشود چیزی render نشود

    return (
        <section className="flex items-center justify-center min-h-screen bg-blue-200 dark:bg-gray-900 px-4">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 w-full max-w-sm"
            >
                <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">
                    Create Account
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your Name"
                        className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="Enter your password"
                        className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm"
                    >
                        Sign Up
                    </button>
                </form>

                {/* لینک های بازگشت */}
                <div
                    className="mt-4 flex justify-between text-xs dark:text-gray-300"
                    suppressHydrationWarning
                >
                    <Link href="/login" className="hover:text-cyan-600 transition-colors duration-200">
                        Back to Login
                    </Link>
                    <Link href="/" className="hover:text-cyan-600 transition-colors duration-200">
                        Back to Home
                    </Link>
                </div>
            </motion.div>
        </section>
    );
}
