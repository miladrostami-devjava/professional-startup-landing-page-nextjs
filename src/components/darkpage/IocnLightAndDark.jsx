"use client";

import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@heroicons/react/24/outline";

export default function IocnLightAndDark() {
    const { theme, setTheme, systemTheme } = useTheme();
    const currentTheme = theme === "system" ? systemTheme : theme;

    return (
        <button
            className="p-2 border rounded transition-colors duration-300"
            onClick={() => setTheme(currentTheme === "light" ? "dark" : "light")}
        >
            {currentTheme === "light" ? (
                <MoonIcon className="text-blue-500 w-6 h-6" />
            ) : (
                <SunIcon className="text-yellow-400 w-6 h-6" />
            )}
        </button>
    );
}
