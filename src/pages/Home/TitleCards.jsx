import React, { useEffect, useState } from "react";
import "./TitleCards.css";
import axios from "axios";

const TitleCards = ({ title, category, limit }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_TMDB_ACCESS_KEY;

    if (!apiKey) {
      console.error("VITE_TMDB_ACCESS_KEY is missing. Set it in .env.local");
      return;
    }

    axios
      .get(
        `https://api.themoviedb.org/3/movie/${category}?api_key=${apiKey}&language=en-US&page=1`
      )
      .then((response) => {
        const results = response.data?.results || [];
        setMovies(results);
      })
      .catch((err) => {
        console.error("TMDB fetch error:", err);
      });
  }, [category]);

  const visibleMovies = limit ? movies.slice(0, limit) : movies;

  return (
    <div className="title-cards">
      {title && <h2>{title}</h2>}
      <div className="cards-row">
        {visibleMovies.map((movie) =>
          movie.poster_path ? (
            <img
              key={movie.id}
              className="card-img"
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title || movie.name}
            />
          ) : null
        )}
      </div>
    </div>
  );
};

export default TitleCards;
