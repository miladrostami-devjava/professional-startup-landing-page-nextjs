"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";
import { SunIcon, MoonIcon, Bars3Icon } from "@heroicons/react/24/outline";
import IocnLightAndDark from "@/components/darkpage/IocnLightAndDark";
import SearchBar from "@/components/SearchBar";

const Navbar = () => {
    const { systemTheme, theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const currentTheme = theme === "system" ? systemTheme : theme;

    return (
        <nav className="container flex items-center py-4 mt-4 sm:mt-8">
            {/* Logo */}
            <div className="py-1 w-32">
                {currentTheme === "light" ? (
                    <Image
                        src="/img/logomilad1.svg"
                        width={100}
                        height={40}
                        className="cursor-pointer"
                        onClick={() => window.location.reload()}
                        alt="logo-light"
                    />
                ) : (
                    <Image
                        src="/img/logomilad2.svg"
                        width={100}
                        height={40}
                        className="cursor-pointer"
                        onClick={() => window.location.reload()}
                        alt="logo-dark"
                    />
                )}
            </div>


            {/* Menu items */}
            <ul className="hidden sm:flex flex-1 justify-end items-center gap-10 text-landing-blue uppercase">


                {/* Dark Mode Toggle */}
                <li>
                    <IocnLightAndDark />
                </li>
                <a
                    href="#feature"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    Features
                </a>

                <a
                    href="#pricing"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    Pricing
                </a>

                <a
                    href="#services"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    Services
                </a>
                <a
                    href="#solutions"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    SolutionsSection
                </a>
                <a
                    href="#blog"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    Blog
                </a>

                <a
                    href="#contact"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    Contact
                </a>
                <a
                    href="#support"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    Support
                </a>
                <a
                    href="#help"
                    className="dark:hover:text-cyan-600 uppercase cursor-pointer px-2 text-sm border border-gray-400 p-1 rounded-lg hover:scale-105 ease-in-out duration-200 hover:text-gray-600 hover:border-cyan-500"
                >
                    HelpCenter
                </a>

                <a
                    href="/login"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-500 dark:bg-cyan-600 dark:text-template-white text-xs hover:bg-template-white dark:hover:bg-template-white dark:hover:text-cyan-500 rounded-md px-7 py-3 uppercase hover:scale-105 ease-out duration-200 hover:border-gray-300 hover:border-[1px] hover:text-teal-800 inline-block"
                >
                    Login
                </a>
                <a
                    href="/signup"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-red-500 dark:bg-cyan-600 dark:text-template-white text-xs hover:bg-template-white dark:hover:bg-template-white dark:hover:text-cyan-500 rounded-md px-7 py-3 uppercase hover:scale-105 ease-out duration-200 hover:border-gray-300 hover:border-[1px] hover:text-teal-800 inline-block"
                >
                    SignUp
                </a>

            </ul>

            {/* Mobile menu icon */}
            <div className="flex sm:hidden flex-1 justify-end">
                <Bars3Icon className="h-8 w-8"/>
            </div>
        </nav>
    );
};

export default Navbar;
