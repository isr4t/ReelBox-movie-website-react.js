import React from "react";
import MovieGrid from "./MovieGrid";

const MovieSection = ({ title, movies }) => {
    if (!movies || movies.length === 0) return null;

    return (
        <section className="mt-12 w-full max-w-7xl px-4">
            <h2 className="text-2xl font-bold mb-4">{title}</h2>
            <MovieGrid movies={movies} />
        </section>
    );
};

export default MovieSection;
