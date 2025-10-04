"use client";

import Image from "next/image";

const ServicesSection = () => {
    const services = [
        { title: "Web Development", description: "High-quality web solutions for your business.", icon: "/img/service1.jpg" },
        { title: "Mobile Apps", description: "Cross-platform mobile applications.", icon: "/img/service2.jpg" },
        { title: "Cloud Solutions", description: "Secure and scalable cloud infrastructure.", icon: "/img/service3.jpg" },
        { title: "UI/UX Design", description: "Modern and user-friendly designs.", icon: "/img/service4.jpeg" },
    ];

    return (
        <section id="services" className="bg-white dark:bg-gray-800 py-10 text-gray-900 dark:text-gray-100">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 dark:text-white">
                    Our Services
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, idx) => (
                        <div
                            key={idx}
                            className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 text-center"
                        >
                            <div className="mb-4 flex justify-center">
                                <Image src={service.icon} width={64} height={64} alt={service.title} />
                            </div>
                            <h3 className="text-xl font-semibold mb-2 dark:text-white">{service.title}</h3>
                            <p className="text-gray-600 dark:text-gray-300 text-sm">{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;