"use client";

import Image from "next/image";

const SolutionsSection = () => {
    const solutions = [
        {
            title: "Enterprise Solutions",
            description: "Customized software and tools for large organizations.",
            icon: "/img/solutions1.png",
        },
        {
            title: "Small Business Tools",
            description: "Affordable and scalable solutions for small companies.",
            icon: "/img/solutions2.jpeg",
        },
        {
            title: "Automation Services",
            description: "Streamline your workflows with smart automation.",
            icon: "/img/solutions3.jpg",
        },
        {
            title: "Analytics & Insights",
            description: "Gain actionable insights from your business data.",
            icon: "/img/solutions4.webp",
        },
    ];

    return (
        <section id="solutions" className="py-20 bg-white dark:bg-gray-800">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 dark:text-white">
                    Our Solutions
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {solutions.map((solution, idx) => (
                        <div
                            key={idx}
                            className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
                        >
                            <div className="mb-4 flex justify-center">
                                <Image
                                    src={solution.icon}
                                    width={64}
                                    height={64}
                                    alt={solution.title}
                                />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 dark:text-white">
                                {solution.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">
                                {solution.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SolutionsSection;