import React from "react";

const MovieGrid = ({ movies }) => (
    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {movies.map((movie) => (
            <li key={movie.id} className="bg-gray-800 p-3 rounded-lg">
                {movie.poster_path && (
                    <img
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        className="w-full h-64 object-cover rounded-md mb-2"
                    />
                )}
                <h3 className="text-white font-bold">{movie.title}</h3>
            </li>
        ))}
    </ul>
);

export default MovieGrid;
