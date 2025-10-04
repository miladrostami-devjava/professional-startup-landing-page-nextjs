"use client";

import { useState } from "react";
import { PaperAirplaneIcon } from "@heroicons/react/24/solid";

const Contact = () => {
    const [email, setEmail] = useState("");

    return (
        <section
            id="contact"
            className="bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 text-white py-20"
        >
            <div className="container mx-auto px-4">
                {/* Heading */}
                <div className="sm:w-3/4 lg:w-1/2 mx-auto text-center mb-10">
                    <p className="uppercase tracking-widest text-sm font-semibold text-purple-200 mb-3">
                        Join our community of professionals
                    </p>
                    <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                        Stay Informed with Industry Insights
                    </h1>
                    <p className="text-purple-100 font-light">
                        Subscribe to receive the latest news, expert tips, and updates
                        on our services directly to your inbox. Stay ahead with actionable insights weekly.
                    </p>
                </div>

                {/* Email Input & Button */}
                <form className="flex flex-col sm:flex-row justify-center gap-4 w-full lg:w-3/4 mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="flex-1 px-5 py-3 rounded-md text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50 transition-all shadow-md"
                    />
                    <button
                        type="submit"
                        className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-md px-6 py-3 transition-all shadow-lg hover:shadow-xl"
                    >
                        <PaperAirplaneIcon className="w-5 h-5 rotate-45" />
                        Contact Us
                    </button>
                </form>

                {/* Optional Note */}
                <p className="text-center text-purple-200 mt-6 text-sm">
                    Your information is secure with us. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
};

export default Contact;
