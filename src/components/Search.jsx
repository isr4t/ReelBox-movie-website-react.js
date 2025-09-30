import React from "react";

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="search">
            <div className="relative w-64 sm:w-80 md:w-96">
                <img
                    src="search.svg"
                    alt="search"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                />
                <input
                    type="text"
                    placeholder="Search through thousands of movies"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-3 py-2 w-full rounded-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
                />
            </div>
        </div>
    );
};

export default Search;
