import { useLoaderData } from "react-router-dom";
import { Card } from "../Components/UI/Card";
export const Movie = () => {
  const moviesData = useLoaderData();

  if (!moviesData) return <h2>No movies found</h2>;

  return (
    <div className="page">
      <div className="movie-container">
        {moviesData.map((curMovie) => (
          <Card key={curMovie.imdbID} movie={curMovie} />
        ))}
      </div>
    </div>
  );
};