import "./MovieDetails.css";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export const MovieDetails = () => {
  const { movieID } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const response = await fetch(
        `https://www.omdbapi.com/?i=${movieID}&apikey=${import.meta.env.VITE_API_KEY}`
      );
      const data = await response.json();
      setMovie(data);
    };

    fetchMovie();
  }, [movieID]);

  if (!movie) return <h2>Loading...</h2>;

  return (
    <div className="page">
      <div className="movie-card">
        <img src={movie.Poster} alt={movie.Title} />
        <h2>{movie.Title}</h2>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
};