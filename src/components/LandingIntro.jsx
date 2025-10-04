"use client";

import Image from "next/image";
import {useState} from "react";

const LandingIntro = () => {
    const [hover, setHover] = useState(false);

    return (
/*
        container flex flex-col lg:flex-row gap-12 mt-14 lg:mt-28 w-full dark:bg-gray-900
*/
        <section className="relative container flex flex-col lg:flex-row gap-14 mt-28 lg:mt-40 w-fit dark:bg-amber-400">
            {/* Content */}
            <div className="flex flex-1 flex-col items-center lg:items-start">
                <h2 className="text-template-blue text-3xl md:text-4xl lg:text-5xl dark:text-template-purple text-center lg:text-left mb-9">
                    Modern & Responsive Landing Page
                  <br/>  <span className="text-template-blue text-center text-3xl text-black">Showcase Your Work with Style</span>
                </h2>

                <p className="text-template-blue text-lg text-center lg:text-left mb-12">
                    A modern and responsive landing page to display your projects — built with Next.js and Tailwind CSS.
                </p>
                <div className="flex justify-center flex-wrap gap-6">
                    <a
                        href="https://github.com/miladrostami-devjava"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <button
                            onMouseOver={() => setHover(true)}
                            onMouseLeave={() => setHover(false)}
                            type="button"
                            className="flex items-center gap-6 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-amber-400 hover:border-amber-300 hover:border-[3px]"
                        >
                            Get it on GitHub
                            <Image
                                src={hover ? "/img/logomiladgithub2.svg" : "/img/githublogo1.png"}
                                width={30}
                                height={30}
                                alt="GitHub Logo"
                            />
                        </button>
                    </a>
                </div>
            </div>

            {/* Image */}
            <div className="flex justify-center flex-1 mb-10 md:mb-16 lg:mb-0 z-10">
                <Image
                    src="/img/landing-intro.jpg"
                    alt="Hero Background"
                    width={800} // مقادیر دلخواه برای نسبت تصویر
                    height={600}
                    className="w-5/6 h-5/6 sm:w-3/4 sm:h-3/4 lg:w-full lg:h-full"
                    priority
                />
            </div>
            {/* Rounded Rectangle */}
            <div className='hidden lg:block bg-template-purple rounded-full absolute h-80 w-1/2 bottom-0 right-0 z-20'></div>


        </section>
    );
};

export default LandingIntro;
