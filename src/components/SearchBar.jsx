"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export default function SearchBar({ onSearch }) {
    const [query, setQuery] = useState("");
    const [isOpen, setIsOpen] = useState(false); // کنترل باز/بسته شدن سرچ‌بار در موبایل
    const { systemTheme, theme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const currentTheme = theme === "system" ? systemTheme : theme;

    const handleSearch = (e) => {
        const value = e.target.value;
        setQuery(value);
        if (onSearch) {
            onSearch(value); // اجرای logic جستجو در صورت ارسال prop
        }
    };

    return (
        <div className="relative flex items-center">
            {/* آیکن جستجو برای موبایل */}
            <button
                className="sm:hidden text-gray-600 dark:text-gray-300"
                onClick={() => setIsOpen(!isOpen)}
            >
                <MagnifyingGlassIcon className="h-6 w-6" />
            </button>

            {/* سرچ‌بار */}
            <div
                className={`${
                    isOpen ? "flex" : "hidden"
                } sm:flex w-full sm:w-64 max-w-xs relative`}
            >
                <MagnifyingGlassIcon
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 dark:text-gray-500"
                />
                <input
                    type="text"
                    placeholder="Search site..."
                    value={query}
                    onChange={handleSearch}
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-cyan-500 transition-all duration-300"
                />
            </div>
        </div>
    );
}
