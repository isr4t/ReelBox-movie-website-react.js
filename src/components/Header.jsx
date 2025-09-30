import React from "react";
import { FilmIcon } from "@heroicons/react/24/solid";

const Header = () => {
    return (
        <div className="relative w-full">
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center bg-[url('/hero-bg.png')]" />
            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Top Logo */}
            <div className="absolute top-6 left-6 flex items-center gap-2 z-20">
                <FilmIcon className="w-8 h-8 text-pink-200" />
                <h1 className="text-2xl font-bold">ReelBox</h1>
            </div>

            {/* Hero Content */}
            <div className="relative z-10 text-center px-4 py-16 max-w-6xl mx-auto">
                <img
                    src="/hero-img.png"
                    alt="Hero banner"
                    className="mx-auto mb-6 w-80 md:w-96 rounded-lg shadow-lg"
                />
                <h1 className="text-3xl md:text-5xl font-bold">
                    Find{" "}
                    <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-purple-500">
            Movies
          </span>{" "}
                    You'll Enjoy Without the Hassle
                </h1>
            </div>
        </div>
    );
};

export default Header;
