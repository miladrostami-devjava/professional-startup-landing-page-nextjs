"use client";


import Expandable from "@/components/Expandable";

export const InfoPanel = () => {
    return (
        <section className="bg-template-white py-20 dark:bg-gray-900 dark:text-gray-300 transition-colors duration-300">
            <div className="container max-w-6xl mx-auto px-4">
                {/* Heading */}
                <div className="sm:w-3/4 lg:w-5/12 mx-auto px-2 mb-12">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl text-center text-template-blue dark:text-template-purple font-semibold">
                        Common Questions About Our Template
                    </h1>
                    <p className="text-center text-template-grey dark:text-gray-400 mt-4 text-lg">
                        Find answers to the most common questions about using and customizing our landing page template.
                        If your question isn’t here, reach out to us directly.
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="flex flex-col gap-4">
                    <Expandable
                        title="What can I use this template for?"
                        content="This landing page template is suitable for startups, small businesses, portfolios, or personal projects. You can customize it to showcase your products, services, or portfolio items effectively."
                    />
                    <Expandable
                        title="How do I customize the design?"
                        content="You can edit the components directly in the Next.js project and modify Tailwind CSS classes. This allows you to change colors, layouts, fonts, and content easily without touching the core logic."
                    />
                    <Expandable
                        title="Is this template free to use?"
                        content="Yes, it’s completely free to fork, modify, and use for personal or commercial projects. Contributions and improvements are always welcome on the GitHub repository."
                    />
                    <Expandable
                        title="What can I use this template for?"
                        content="This landing page template is suitable for startups, small businesses, portfolios, or personal projects. You can customize it to showcase your products, services, or portfolio items effectively."
                    />
                    <Expandable
                        title="How do I customize the design?"
                        content="You can edit the components directly in the Next.js project and modify Tailwind CSS classes. This allows you to change colors, layouts, fonts, and content easily without touching the core logic."
                    />
                    <Expandable
                        title="Is this template free to use?"
                        content="Yes, it’s completely free to fork, modify, and use for personal or commercial projects. Contributions and improvements are always welcome on the GitHub repository."
                    />
                    <Expandable
                        title="Can I use it for multiple projects?"
                        content="Absolutely! You can use this template for as many projects as you like, whether personal or commercial, without any restrictions."
                    />
                    <Expandable
                        title="Do I need coding skills to use it?"
                        content="Basic knowledge of Next.js and Tailwind CSS is helpful, but you can also make simple customizations like text, colors, and images without deep coding experience."
                    />
                    <Expandable
                        title="Is it responsive on mobile devices?"
                        content="Yes, the template is fully responsive and optimized for desktops, tablets, and mobile devices, thanks to Tailwind's responsive utility classes."
                    />
                    <Expandable
                        title="Can I integrate third-party libraries?"
                        content="Yes, you can integrate any React or Next.js compatible library, such as sliders, charts, or forms, to enhance the functionality of your landing page."
                    />
                    <Expandable
                        title="How do I report issues or contribute?"
                        content="You can report issues or contribute to the template via the GitHub repository. Pull requests, bug reports, and suggestions are always welcome."
                    />
                    <Expandable
                        title="Are there any pre-built components included?"
                        content="Yes, the template includes reusable components like buttons, cards, and sections which you can customize or reuse in your own projects."
                    />
                    <Expandable
                        title="Can I change the color theme easily?"
                        content="Yes, by modifying Tailwind CSS classes and theme variables, you can change the colors of buttons, text, backgrounds, and other elements throughout the template."
                    />

                </div>
            </div>
        </section>

    );
};


