"use client";

import { motion } from "framer-motion";



export const Button = ({ children, className = "", ...props }) => {
    return (
        <button
            {...props}
            className={`px-4 py-2 rounded-lg font-medium transition ease-in-out duration-200 ${className}`}
        >
            {children}
        </button>
    );
};




const plans = [
    {
        name: "Basic",
        price: "$19/mo",
        features: ["1 Project", "Basic Support", "Community Access"],
        highlight: false,
    },
    {
        name: "Pro",
        price: "$49/mo",
        features: ["10 Projects", "Priority Support", "Analytics Dashboard"],
        highlight: true,
    },
    {
        name: "Enterprise",
        price: "Custom",
        features: ["Unlimited Projects", "Dedicated Support", "Advanced Analytics"],
        highlight: false,
    },
];

const Pricing = () => {
    return (
        <section id="pricing" className="py-20 bg-gray-50 dark:bg-gray-900">
            <div className="container text-center">
                <h2 className="text-3xl font-bold mb-6 dark:text-white">Pricing Plans</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-12">
                    Choose the plan that fits your business best
                </p>

                <div className="grid md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.05 }}
                            className={`rounded-2xl shadow-lg border p-6 transition ${
                                plan.highlight
                                    ? "border-cyan-500 bg-white dark:bg-gray-800"
                                    : "border-gray-200 bg-white dark:bg-gray-800"
                            }`}
                        >
                            <h3 className="text-xl font-semibold mb-4 dark:text-white">
                                {plan.name}
                            </h3>
                            <p className="text-3xl font-bold mb-6 text-cyan-600">
                                {plan.price}
                            </p>
                            <ul className="mb-6 space-y-2 text-gray-600 dark:text-gray-300">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx}>✔ {feature}</li>
                                ))}
                            </ul>
                            <Button
                                className={`w-full ${
                                    plan.highlight
                                        ? "bg-cyan-600 hover:bg-cyan-700 text-white"
                                        : "bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white"
                                }`}
                            >
                                Choose Plan
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Pricing;
