"use client";

import { useRouter } from 'next/navigation';
import Image from "next/image";

const Features = () => {

    const router = useRouter();

    return (
        <section
            className="bg-template-white dark:bg-gray-800 py-20 mt-20 lg:mt-60"
            id="feature"
        >
            {/* Heading */}
            <div className="sm:w-3/4 lg:w-5/12 mx-auto px-2">
                {/* title */}
                <h1 className='text-3xl text-center text-template-blue dark:text-white mb-12'>
                    Features
                </h1>
                <h1 className="text-3xl md:text-4xl text-center text-template-blue dark:text-white font-bold mb-4">
                    Why Choose This Template
                </h1>

                {/* short description */}
                <p className="text-center text-template-grey mt-4 text-lg md:text-xl">
                    Quickly showcase your projects, highlight your skills, and impress clients with a modern, responsive
                    landing page built with Next.js and Tailwind CSS.
                </p>
            </div>


            {/* Feature #1 */}
            <div className="relative mt-20 lg:mt-40">
                <div className="container flex flex-col lg:flex-row items-center justify-center gap-x-24">

                    {/* Image */}
                    <div className="flex flex-1 justify-center z-10 mb-10 lg:mb-0">
                        <Image
                            src="/img/features1.jpg"
                            alt="Feature 1"
                            width={800}
                            height={600}
                            className="w-5/6 h-5/6 sm:w-3/4 sm:h-3/4 lg:w-full lg:h-full rounded-xl shadow-lg"
                            priority
                        />
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-1 flex-col items-center lg:items-start">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-template-blue dark:text-template-purple mb-4">
                            Launch Your Site in Seconds
                        </h1>
                        <p className="text-template-grey my-4 text-center lg:text-left sm:w-3/4 lg:w-full text-lg md:text-xl">
                            Instantly set up your company landing page with our ready-to-use template.
                            Customize layouts, content, and colors effortlessly — no coding headaches!
                        </p>
                        <button
                            type="button"
                            onClick={()=> router.push("/features/launch-your-site-in-seconds")}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Rounded Rectangle */}
                <div
                    className="hidden lg:block overflow-hidden bg-template-purple rounded-r-full absolute h-80 w-1/2 -bottom-24 -left-36"
                ></div>
            </div>


            {/* Feature #2 */}
            <div className="relative mt-20 lg:mt-40">
                <div className="container flex flex-col lg:flex-row-reverse items-center justify-center gap-x-24">

                    {/* Image */}
                    <div className="flex flex-1 justify-center z-10 mb-10 lg:mb-0">
                        <Image
                            src="/img/feature1.webp"
                            alt="Feature 2"
                            width={800}
                            height={600}
                            className="w-5/6 h-5/6 sm:w-3/4 sm:h-3/4 lg:w-full lg:h-full rounded-xl shadow-lg"
                            priority
                        />
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-1 flex-col items-center lg:items-start">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-template-blue dark:text-template-purple mb-4">
                            Tailor Your Landing Page
                        </h1>
                        <p className="text-template-grey my-4 text-center lg:text-left sm:w-3/4 lg:w-full text-lg md:text-xl">
                            Easily customize layouts, colors, and content with our user-friendly Next.js & Tailwind CSS setup.
                            Build a unique website that reflects your brand in minutes.
                        </p>
                        <button
                            type="button"
                            onClick={()=> router.push("/features/tailor-your-landing-page")}
                            className="bg-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Rounded Rectangle */}
                <div
                    className="hidden lg:block overflow-hidden bg-template-purple rounded-full absolute h-80 w-1/2 top-32 right-0 lg:-bottom-28 lg:right-20"
                ></div>
            </div>


            {/* Feature #3 */}
            <div className="relative mt-20 lg:mt-40">
                <div className="container flex flex-col lg:flex-row items-center justify-center gap-x-24">

                    {/* Image */}
                    <div className="flex flex-1 justify-center z-10 mb-10 lg:mb-0">
                        <Image
                            src="/img/features3.jpg"
                            alt="Feature 3"
                            width={800}
                            height={600}
                            className="w-5/6 h-5/6 sm:w-3/4 sm:h-3/4 lg:w-full lg:h-full rounded-xl shadow-lg"
                            priority
                        />
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-1 flex-col items-center lg:items-start">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-template-blue dark:text-template-purple mb-4">
                            Showcase Your Projects
                        </h1>
                        <p className="text-template-grey my-4 text-center lg:text-left sm:w-3/4 lg:w-full text-lg md:text-xl">
                            Highlight your best work in a clean, modern layout. Make it easy for clients and partners to see your achievements at a glance.
                        </p>
                        <button
                            type="button"
                            onClick={()=> router.push("/features/showcase-your-projects")}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Rounded Rectangle */}
                <div className="hidden lg:block overflow-hidden bg-template-purple rounded-r-full absolute h-80 w-1/2 -bottom-24 -left-36"></div>
            </div>

            {/* Feature #4 */}
            <div className="relative mt-20 lg:mt-40">
                <div className="container flex flex-col lg:flex-row-reverse items-center justify-center gap-x-24">

                    {/* Image */}
                    <div className="flex flex-1 justify-center z-10 mb-10 lg:mb-0">
                        <Image
                            src="/img/features4.jpg"
                            alt="Feature 4"
                            width={800}
                            height={600}
                            className="w-5/6 h-5/6 sm:w-3/4 sm:h-3/4 lg:w-full lg:h-full rounded-xl shadow-lg"
                            priority
                        />
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-1 flex-col items-center lg:items-start">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-template-blue dark:text-template-purple mb-4">
                            Streamline Team Collaboration
                        </h1>
                        <p className="text-template-grey my-4 text-center lg:text-left sm:w-3/4 lg:w-full text-lg md:text-xl">
                            Enable your team to work together effortlessly. Share updates, resources, and project progress in a single, elegant interface.
                        </p>
                        <button
                            type="button"
                            onClick={()=>router.push("/features/streamline-team-collaboration")}
                            className="bg-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Rounded Rectangle */}
                <div className="hidden lg:block overflow-hidden bg-template-purple rounded-full absolute h-80 w-1/2 top-32 right-0 lg:-bottom-28 lg:right-20"></div>
            </div>

            {/* Feature #5 */}
            <div className="relative mt-20 lg:mt-40">
                <div className="container flex flex-col lg:flex-row items-center justify-center gap-x-24">

                    {/* Image */}
                    <div className="flex flex-1 justify-center z-10 mb-10 lg:mb-0">
                        <Image
                            src="/img/features5.jpg"
                            alt="Feature 5"
                            width={800}
                            height={600}
                            className="w-5/6 h-5/6 sm:w-3/4 sm:h-3/4 lg:w-full lg:h-full rounded-xl shadow-lg"
                            priority
                        />
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-1 flex-col items-center lg:items-start">
                        <h1 className="text-3xl md:text-4xl font-extrabold text-template-blue dark:text-template-purple mb-4">
                            Impress Clients Instantly
                        </h1>
                        <p className="text-template-grey my-4 text-center lg:text-left sm:w-3/4 lg:w-full text-lg md:text-xl">
                            Make a lasting impression with a professional, polished landing page. Showcase your company’s portfolio in a way that stands out.
                        </p>
                        <button
                            type="button"
                            onClick={() => router.push("/features/impress-clients")}
                            className="bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-cyan-500 hover:text-white transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>
                </div>

                {/* Rounded Rectangle */}
                <div className="hidden lg:block overflow-hidden bg-template-purple rounded-r-full absolute h-80 w-1/2 -bottom-24 -left-36"></div>
            </div>

            


        </section>
    );
};

export default Features;
