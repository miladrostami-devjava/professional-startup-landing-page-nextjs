"use client";

import Image from "next/image";
import Link from "next/link";

export default function StreamlineTeamCollaboration() {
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
                        Streamline Team Collaboration
                    </h1>
                    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6">
                        Empower your team with a unified platform that makes communication,
                        resource sharing, and project tracking seamless. Eliminate silos,
                        foster productivity, and ensure everyone stays aligned.
                    </p>
                    <button className="bg-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-cyan-500 transition-all duration-300">
                        Get Started
                    </button>
                </div>
                <div className="flex-1">
                    <Image
                        src="/img/streamlineteamfeature.jpeg"
                        alt="Team Collaboration"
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
                    Why Choose Streamlined Collaboration?
                </h2>
                <div className="grid gap-12 md:grid-cols-3">
                    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-purple-100 to-blue-100 dark:from-gray-800 dark:to-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Centralized Workspace</h3>
                        <p>
                            Manage all your projects, discussions, and files in one place.
                            Say goodbye to scattered tools and missed updates.
                        </p>
                    </div>
                    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-pink-100 to-yellow-100 dark:from-gray-800 dark:to-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Seamless Communication</h3>
                        <p>
                            Keep your team connected with instant messaging, real-time updates,
                            and collaborative editing.
                        </p>
                    </div>
                    <div className="p-6 rounded-2xl shadow-lg bg-gradient-to-br from-green-100 to-teal-100 dark:from-gray-800 dark:to-gray-700">
                        <h3 className="text-xl font-semibold mb-4">Boosted Productivity</h3>
                        <p>
                            Reduce inefficiencies, track progress, and empower teams to deliver
                            better results faster.
                        </p>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-gradient-to-r from-purple-600 to-pink-500 py-16">
                <div className="container mx-auto text-center text-white">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Ready to Transform Your Teamwork?
                    </h2>
                    <p className="mb-6 text-lg md:text-xl">
                        Join thousands of teams already working smarter and faster with our
                        collaboration platform.
                    </p>
                    <button className="bg-white text-purple-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300">
                        Try it Free
                    </button>
                </div>
            </section>
        </div>
    );
}

