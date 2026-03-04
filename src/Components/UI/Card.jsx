import "./Card.css";
import { useNavigate } from "react-router-dom";

export const Card = ({ movie }) => {
  const navigate = useNavigate();

  if (!movie) return null;

  const handleClick = () => {
    navigate(`/movie/${movie.imdbID}`);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="card-img">
        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
        />

        {/* Hover Overlay */}
        <div className="overlay">
          <button className="play-btn">▶ Play</button>
        </div>
      </div>

      <div className="card-info">
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </div>
    </div>
  );
};