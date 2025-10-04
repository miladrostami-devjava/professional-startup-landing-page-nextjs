"use client";

import { useState } from "react";

export default function HelpCenter() {
    const [query, setQuery] = useState("");

    const faqs = [
        { q: "How can I reset my password?", a: "Go to settings > security and choose 'Reset Password'." },
        { q: "Where can I see my invoices?", a: "Invoices are available in your dashboard under 'Billing'." },
        { q: "Do you offer customer support?", a: "Yes, we provide 24/7 support via chat and email." },
        { q: "Can I upgrade my plan anytime?", a: "Absolutely. You can upgrade from your account settings." },
    ];

    const filteredFaqs = faqs.filter(
        (item) =>
            item.q.toLowerCase().includes(query.toLowerCase()) ||
            item.a.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <section id="help" className="bg-white dark:bg-gray-900 py-20">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">
                    Help Center
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                    Find answers to your questions or get in touch with our support team.
                </p>

                {/* Search Box */}
                <div className="flex justify-center mb-10">
                    <div className="relative w-full max-w-xl">
                        <span className="absolute left-3 top-3 text-gray-400">🔍</span>
                        <input
                            type="text"
                            placeholder="Search for help..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500"
                        />
                    </div>
                </div>

                {/* FAQs */}
                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {filteredFaqs.length > 0 ? (
                        filteredFaqs.map((item, index) => (
                            <div
                                className="bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300">
                                <div className="p-6 text-left">
                                    <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">{item.q}</h3>
                                    <p className="text-gray-600 dark:text-gray-300">{item.a}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-gray-500 dark:text-gray-400 col-span-2">
                            No results found.
                        </p>
                    )}
                </div>

                {/* Contact Options */}
                <div className="flex flex-wrap justify-center gap-6">
                    <a
                        href="#chat"
                        className="px-4 py-2 bg-blue-500 dark:bg-cyan-600 text-white dark:text-gray-100 rounded-lg hover:bg-blue-600 dark:hover:bg-cyan-700 transition-colors duration-300"
                    >
                        Live Chat
                    </a>
                    <a
                        href="#email"
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
                    >
                        Email Support
                    </a>
                    <a
                        href="#call"
                        className="px-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-300"
                    >
                        Call Us
                    </a>
                </div>
            </div>
        </section>
    );
}