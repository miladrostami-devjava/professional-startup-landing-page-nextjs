"use client";

import Image from "next/image";

const Footer = () => {
    return (
        <footer className="py-8" style={{backgroundColor:"#1F2937"}}>
            <div className="container flex flex-col md:flex-row items-center">
                <div className="flex flex-1 flex-wrap items-center justify-center md:justify-start gap-12">
                    <Image
                        src="/img/logomilad1.svg"
                        alt="Company Logo"
                        width={100}
                        height={40}
                        className="object-contain"
                        priority
                    />
                    <ul className="flex text-white uppercase gap-12  text-xs">
                        <li>
                            <a
                                href="#feature"
                                className="cursor-pointer px-2 text-lg  p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 ">
                                Features
                            </a>
                        </li>
                        <li>
                            <button
                                onClick={() => window.location.href = "#pricing"}
                                className="cursor-pointer px-2 text-lg  p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 ">
                                Pricing
                            </button>
                        </li>
                        <li>
                            <button
                                onClick={() => window.location.href = "#contact"}
                                className="cursor-pointer px-2 text-lg  p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 ">
                                Contact
                            </button>
                        </li>
                    </ul>
                </div>

                <div className="flex gap-10 mt-12 md:mt-0">
                    <a
                        href="https://x.com/miladrostami71?s=09"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Image
                            src="/img/x.svg"
                            alt="X"
                            width={30}
                            height={30}
                            className="object-contain invert"
                        />
                    </a>
                    <a
                        href="https://github.com/miladrostami-devjava"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <Image
                            src="/img/githublogo1.svg"
                            alt="GitHub"
                            width={30}
                            height={30}
                            className="object-contain invert"
                        />
                    </a>
                </div>


            </div>


        </footer>
    );
};

export default Footer;
