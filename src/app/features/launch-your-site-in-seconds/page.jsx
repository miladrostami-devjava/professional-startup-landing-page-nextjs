"use client";

import Image from "next/image";
import Link from "next/link";

export default function LaunchYourSitePage() {
    return (
        <section className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-black py-20">
            <div className="container mx-auto px-6 lg:px-20">

                {/* Back Button */}
                <div className="mb-10">
                    <Link
                        href="/#feature"
                        className="text-blue-500 hover:underline text-sm font-medium"
                    >
                        ← Back to Features
                    </Link>
                </div>

                {/* Header Section */}
                <div className="text-center lg:text-left lg:w-3/4 mx-auto mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-blue-600 dark:text-cyan-400 leading-tight">
                        🚀 Launch Your Site in Seconds
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                        Get your professional landing page live instantly with our pre-built templates.
                        No coding required — just customize layouts, content, and branding, and you’re ready to go.
                    </p>
                </div>

                {/* Main Content */}
                <div className="flex flex-col lg:flex-row items-center gap-16">

                    {/* Image */}
                    <div className="flex-1 relative">
                        <div className="absolute -top-10 -left-10 w-72 h-72 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full blur-3xl opacity-40"></div>
                        <Image
                            src="/img/launchyoursite.png"
                            alt="Launch your site"
                            width={900}
                            height={600}
                            className="rounded-2xl shadow-2xl border border-blue-200 dark:border-gray-700 relative z-10"
                            priority
                        />
                    </div>

                    {/* Text + CTA */}
                    <div className="flex-1 flex flex-col items-center lg:items-start">
                        <h2 className="text-2xl md:text-3xl font-bold text-blue-700 dark:text-cyan-300 mb-6">
                            Why waste time when you can go live today?
                        </h2>
                        <ul className="space-y-4 text-gray-700 dark:text-gray-300 text-lg">
                            <li>✅ Ready-to-use layouts for startups, portfolios, and businesses</li>
                            <li>✅ Fully customizable with Tailwind & Next.js</li>
                            <li>✅ Optimized for performance and SEO out of the box</li>
                            <li>✅ Mobile-friendly and responsive design</li>
                        </ul>
                        <button className="mt-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:scale-105 transition-transform duration-300">
                            Get Started Now
                        </button>
                    </div>
                </div>

                {/* Extra Section */}
                <div className="mt-20 text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-blue-600 dark:text-cyan-400 mb-4">
                        One Click Away from Your Dream Website ✨
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                        Whether you’re a freelancer, entrepreneur, or growing business,
                        our setup helps you launch fast and focus on what truly matters: your success.
                    </p>
                </div>
            </div>
        </section>
    );
}
