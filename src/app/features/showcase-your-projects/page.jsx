"use client";

import Image from "next/image";
import Link from "next/link";

export default function ShowcaseYourProjects() {
    return (
        <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
            {/* Back Link */}
            <div className="container mx-auto px-6 py-8">
                <Link
                    href="/#feature"
                    className="text-blue-500 hover:underline text-sm"
                >
                    ← Back to Features
                </Link>
            </div>

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-16 flex flex-col lg:flex-row items-center gap-12">
                <div className="flex-1 text-center lg:text-left">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-template-blue dark:text-template-purple leading-tight mb-6">
                        Showcase Your Projects
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6">
                        Present your work in a visually stunning and organized layout.
                        Highlight achievements, milestones, and creative solutions that make
                        your portfolio stand out and capture attention instantly.
                    </p>
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-cyan-500 transition-all duration-300">
                        Start Showcasing
                    </button>
                </div>
                <div className="flex-1">
                    <Image
                        src="/img/showcasefeature.jpeg"
                        alt="Showcase Projects"
                        width={700}
                        height={500}
                        className="rounded-2xl shadow-xl"
                        priority
                    />
                </div>
            </section>

            {/* Benefits Section */}
            <section className="container mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-center mb-12">
                    Why Showcase Your Projects?
                </h2>
                <div className="grid gap-12 md:grid-cols-3">
                    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-800 dark:to-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Professional Presentation</h3>
                        <p>
                            Impress clients and employers with a polished, modern portfolio
                            that demonstrates your expertise and attention to detail.
                        </p>
                    </div>
                    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-pink-100 to-yellow-100 dark:from-gray-800 dark:to-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Easy Navigation</h3>
                        <p>
                            Organize your projects in a clear, accessible format so visitors
                            can quickly understand your skills and achievements.
                        </p>
                    </div>
                    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-green-100 to-teal-100 dark:from-gray-800 dark:to-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Stand Out from the Crowd</h3>
                        <p>
                            Gain a competitive edge by showcasing unique projects that
                            highlight your creativity, problem-solving, and innovation.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-gradient-to-r from-blue-600 to-cyan-500 py-16">
                <div className="container mx-auto text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Share Your Best Work?
                    </h2>
                    <p className="mb-6 text-lg md:text-xl">
                        Build a portfolio that showcases your projects in the best light
                        and helps you connect with opportunities worldwide.
                    </p>
                    <button className="bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300">
                        Create Your Portfolio
                    </button>
                </div>
            </section>
        </div>
    );
}
