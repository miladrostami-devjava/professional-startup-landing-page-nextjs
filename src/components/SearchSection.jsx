// components/SearchSection.jsx
"use client";

import SearchBar from "./SearchBar";

export default function SearchSection() {
    const handleSearch = (query) => {
        console.log("Searching:", query);
    };

    return (
        <div className="w-full flex justify-center mt-6 px-4">
            <div className="w-full max-w-4xl"> {/* بیشترین عرض برای دسکتاپ */}
                <SearchBar onSearch={handleSearch} />
            </div>
        </div>
    );
}
