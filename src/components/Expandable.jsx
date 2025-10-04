"use client";

import Image from "next/image";
import { useRef, useState } from "react";

 const Expandable = ({ title, content }) => {
    const [active, setActive] = useState(false);
    const [height, setHeight] = useState("0px");
    const [rotate, setRotate] = useState("transform duration-700 ease");

    const contentSpace = useRef(null);

    const toggleAccordion = () => {
        setActive(!active);
        setHeight(active ? "0px" : `${contentSpace.current.scrollHeight}px`);
        setRotate(
            active
                ? "transform duration-700 ease"
                : "transform duration-700 ease rotate-180"
        );
    };

    return (
        <div className="flex flex-col sm:w-3/4 lg:w-5/12 mx-auto mb-4 rounded-lg shadow-sm overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow duration-300">
            <button
                className="py-4 px-5 bg-white dark:bg-gray-800 flex items-center justify-between w-full cursor-pointer focus:outline-none hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-300"
                onClick={toggleAccordion}
            >
                <p className="text-lg font-medium text-template-blue dark:text-template-purple">{title}</p>
                <Image
                    src="/img/icon-arrow.svg"
                    alt="Chevron icon"
                    width={20}
                    height={20}
                    className={`${rotate} transition-transform duration-500 ease-in-out`}
                />
            </button>
            <div
                ref={contentSpace}
                style={{maxHeight: height}}
                className="overflow-hidden transition-[max-height] duration-500 ease-in-out bg-gray-50 dark:bg-gray-900 px-5"
            >
                <div className="py-4 text-gray-700 dark:text-gray-300 text-sm">
                    {content}
                </div>
            </div>
        </div>
    );
};
export default Expandable;
