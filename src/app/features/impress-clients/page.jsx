"use client";

import Image from "next/image";
import Link from "next/link";

const FeatureDetail = () => {
    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="container mx-auto px-4 lg:px-20">

                {/* Breadcrumb / Back Link */}
                <div className="mb-8">
                    <Link href="/#feature" className="text-blue-500 hover:underline text-sm">
                        ← Back to Features
                    </Link>
                </div>

                {/* Feature Header */}
                <div className="flex flex-col lg:flex-row items-center gap-x-16 mb-16">
                    <div className="flex-1">
                        <Image
                            src="/img/impressfeature.jpg"
                            alt="Impress Clients Instantly"
                            width={800}
                            height={600}
                            className="w-full rounded-xl shadow-lg"
                            priority
                        />
                    </div>
                    <div className="flex-1 flex flex-col items-start mt-8 lg:mt-0">
                        <h1 className="text-4xl md:text-5xl font-extrabold text-template-blue dark:text-template-purple mb-6">
                            Impress Clients Instantly
                        </h1>
                        <p className="text-gray-700 dark:text-gray-300 text-lg md:text-xl mb-6">
                            A polished landing page can dramatically improve your company's first impression.
                            Highlight your portfolio, showcase projects, and communicate your brand’s value in a clean, modern layout.
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-base md:text-lg mb-6">
                            This feature is perfect for agencies, freelancers, and startups who want to convert visitors into clients quickly.
                            With customizable components, responsive design, and professional styling, you can adapt it to your unique brand identity.
                        </p>
                        <button
                            className="bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300 shadow-md"
                        >
                            Get Started
                        </button>
                    </div>
                </div>

                {/* Additional Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                        <h3 className="font-bold text-lg text-template-blue dark:text-template-purple mb-3">Customizable Layout</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Adjust layouts, fonts, colors, and sections to match your brand without touching code.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                        <h3 className="font-bold text-lg text-template-blue dark:text-template-purple mb-3">Responsive Design</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Looks great on desktop, tablet, and mobile devices with full responsiveness.
                        </p>
                    </div>
                    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-md">
                        <h3 className="font-bold text-lg text-template-blue dark:text-template-purple mb-3">Fast & Optimized</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            Optimized images, code, and performance for smooth user experience and quick loading times.
                        </p>
                    </div>
                </div>

                {/* Optional CTA Section */}
                <div className="mt-16 text-center">
                    <h2 className="text-3xl font-extrabold text-template-blue dark:text-template-purple mb-4">
                        Ready to Impress Your Clients?
                    </h2>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">
                        Start using this template today and elevate your company’s online presence.
                    </p>
                    <button className="bg-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-600 transition-all shadow-md">
                        Try It Now
                    </button>
                </div>
            </div>
        </section>
    );
};

export default FeatureDetail;
