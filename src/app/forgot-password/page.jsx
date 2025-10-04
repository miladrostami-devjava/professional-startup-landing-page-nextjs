"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Password reset link sent to ${email}`);
    };

    if (!mounted) return null;

    return (
        <section className="flex items-center justify-center min-h-screen bg-blue-200 dark:bg-gray-900 px-4">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-6 w-full max-w-sm"
            >
                <h2 className="text-2xl font-bold text-center mb-4 dark:text-white">
                    Forgot Password
                </h2>

                <p className="text-center text-gray-600 dark:text-gray-300 text-sm mb-4">
                    Enter your email to receive a password reset link
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full p-2 text-sm border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-cyan-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                        required
                    />

                    <button
                        type="submit"
                        className="w-full py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 text-sm"
                    >
                        Send Reset Link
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
