"use client";

const SupportSection = () => {
    const supports = [
        {
            title: "Technical Support",
            description: "Get help from our expert team for all technical issues.",
        },
        {
            title: "Customer Service",
            description: "Quick responses to your inquiries and requests.",
        },
        {
            title: "Documentation",
            description: "Access detailed guides and FAQs to solve problems yourself.",
        },
        {
            title: "Live Chat & Email",
            description: "Reach out anytime through live chat or email support.",
        },
    ];

    return (
        <section id="support" className="py-20 bg-gray-50 dark:bg-gray-800">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 dark:text-white">
                    Support
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {supports.map((support, idx) => (
                        <div
                            key={idx}
                            className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
                        >
                            <h3 className="text-xl font-semibold mb-2 dark:text-white">
                                {support.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">
                                {support.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SupportSection;