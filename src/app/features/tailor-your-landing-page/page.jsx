"use client";

import Image from "next/image";
import Link from "next/link";
import { Wand2, Palette, Layout } from "lucide-react";

export default function TailorYourLandingPage() {
    return (
        <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            {/* Back Link */}
            <div className="container mx-auto px-6 py-8">
                <Link
                    href="/#feature"
                    className="text-purple-600 hover:underline text-sm"
                >
                    ← Back to Features
                </Link>
            </div>

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
                <div className="flex flex-col justify-center text-center lg:text-left">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-template-purple mb-6">
                        Tailor Your Landing Page
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6">
                        Build a landing page that’s truly yours. With our flexible design
                        system, you can customize layouts, colors, and components effortlessly
                        — no coding headaches, just creativity.
                    </p>
                    <button className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-cyan-500 transition-all duration-300">
                        Customize Now
                    </button>
                </div>
                <div className="flex justify-center">
                    <Image
                        src="/img/tailoryourlandingpagefeature.jpeg"
                        alt="Tailor Landing Page"
                        width={700}
                        height={500}
                        className="rounded-2xl shadow-xl"
                        priority
                    />
                </div>
            </section>

            {/* Features Section */}
            <section className="container mx-auto px-6 py-20">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Everything You Need to Make It Yours
                </h2>
                <div className="grid gap-8 md:grid-cols-3">
                    <div className="p-6 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 dark:from-gray-800 dark:to-gray-700 shadow-lg text-center">
                        <Wand2 className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                        <h3 className="font-bold text-xl mb-3">Drag & Drop Simplicity</h3>
                        <p>
                            Move sections around, adjust elements, and experiment
                            without breaking a single line of code.
                        </p>
                    </div>
                    <div className="p-6 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-gray-800 dark:to-gray-700 shadow-lg text-center">
                        <Palette className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                        <h3 className="font-bold text-xl mb-3">Endless Styling</h3>
                        <p>
                            Change fonts, colors, and themes with ease to perfectly
                            match your brand identity and style.
                        </p>
                    </div>
                    <div className="p-6 rounded-xl bg-gradient-to-br from-green-100 to-teal-100 dark:from-gray-800 dark:to-gray-700 shadow-lg text-center">
                        <Layout className="w-12 h-12 text-green-600 mx-auto mb-4" />
                        <h3 className="font-bold text-xl mb-3">Flexible Layouts</h3>
                        <p>
                            Whether you want a minimalist page or a rich media showcase,
                            adapt layouts to your goals in minutes.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-gradient-to-r from-purple-600 to-pink-500 py-20 text-center text-white">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Design Your Perfect Landing Page?
                </h2>
                <p className="mb-6 text-lg md:text-xl">
                    Start customizing today and create a page that leaves a lasting impression.
                </p>
                <button className="bg-white text-purple-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300">
                    Get Started
                </button>
            </section>
        </div>
    );
}

