"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const blogPosts = [
    {
        id: 1,
        title: "How Digital Transformation Shapes Businesses",
        description:
            "Discover how adopting digital solutions can help companies improve efficiency, cut costs, and grow faster.",
        date: "Oct 1, 2025",
        author: "Milad Rostami",
        image: "/img/blog1.jpg",
    },
    {
        id: 2,
        title: "Top 5 Strategies for Growing Your Startup",
        description:
            "Learn proven strategies to take your startup to the next level with sustainable growth methods.",
        date: "Sep 25, 2025",
        author: "Business Team",
        image: "/img/blog2.jpeg",
    },
    {
        id: 3,
        title: "The Future of Remote Work",
        description:
            "Understand the trends shaping the future of work and how companies can adapt to hybrid models.",
        date: "Sep 15, 2025",
        author: "Company Insights",
        image: "/img/blog3.jpeg",
    },
];

export default function Blog() {
    return (
        <section className="py-20 bg-gray-50 dark:bg-gray-900" id="blog">
            <div className="container mx-auto px-6">
                {/* Section Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                        Our Blog
                    </h2>
                    <p className="mt-3 text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Insights, news, and updates to help your business stay ahead in a fast-moving digital world.
                    </p>
                </div>

                {/* Blog Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {blogPosts.map((post) => (
                        <motion.div
                            key={post.id}
                            whileHover={{ y: -10 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden"
                        >
                            {/* Image */}
                            <div className="relative h-56 w-full">
                                <Image
                                    src={post.image}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    {post.date} • {post.author}
                                </p>
                                <h3 className="text-xl font-semibold mt-2 text-gray-900 dark:text-white">
                                    {post.title}
                                </h3>
                                <p className="mt-3 text-gray-600 dark:text-gray-300">
                                    {post.description}
                                </p>

                                <a
                                    href={`/blog/${post.id}`}
                                    className="mt-4 inline-block text-template-purple font-medium hover:underline"
                                >
                                    Read More →
                                </a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
