import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Search from "./components/Search";
import MovieSection from "./components/MovieSection";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
    },
};

const App = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState([]);
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [allMovies, setAllMovies] = useState([]);

    const fetchTrendingMovies = async () => {
        const res = await fetch(`${API_BASE_URL}/trending/movie/day`, API_OPTIONS);
        const data = await res.json();
        setTrendingMovies(data.results || []);
    };

    const fetchPopularMovies = async () => {
        const res = await fetch(`${API_BASE_URL}/movie/popular`, API_OPTIONS);
        const data = await res.json();
        setPopularMovies(data.results || []);
    };

    const fetchAllMovies = async () => {
        const res = await fetch(`${API_BASE_URL}/discover/movie?sort_by=popularity.desc`, API_OPTIONS);
        const data = await res.json();
        setAllMovies(data.results || []);
    };

    const fetchSearchMovies = async (query) => {
        if (!query) return;
        const res = await fetch(`${API_BASE_URL}/search/movie?query=${query}`, API_OPTIONS);
        const data = await res.json();
        setSearchResults(data.results || []);
    };

    useEffect(() => {
        fetchTrendingMovies();
        fetchPopularMovies();
        fetchAllMovies();
    }, []);

    useEffect(() => {
        if (searchTerm) fetchSearchMovies(searchTerm);
    }, [searchTerm]);

    return (
        <main className="relative min-h-screen flex flex-col items-center justify-center text-white">
            <Header />
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            {searchTerm && <MovieSection title="Search Results" movies={searchResults} />}
            <MovieSection title="Trending Movies" movies={trendingMovies} />
            <MovieSection title="Popular Movies" movies={popularMovies} />
            <MovieSection title="All Movies" movies={allMovies} />
        </main>
    );
};

export default App;
