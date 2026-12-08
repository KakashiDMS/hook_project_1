import { useState } from "react";

function MovieCard({ movie, onEdit, onDelete }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="movie-card">
      <div className="poster-wrap">
        {movie.posterURL && !imageFailed ? (
          <img
            className="movie-poster"
            src={movie.posterURL}
            alt={`${movie.title} poster`}
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="poster-fallback" aria-label="Poster unavailable">
            <span>SS</span>
            <small>POSTER<br />UNAVAILABLE</small>
          </div>
        )}
        <span className="rating-badge">
          <span aria-hidden="true">★</span> {Number(movie.rating).toFixed(1)}
        </span>
        <div className="card-actions">
          <button
            className="icon-button"
            type="button"
            onClick={() => onEdit(movie)}
            aria-label={`Edit ${movie.title}`}
            title="Edit movie"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="m12.9 4.1 3 3M3.5 16.5l3.3-.7L16 6.6a2.1 2.1 0 0 0-3-3l-9.2 9.2-.3 3.7Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            className="icon-button"
            type="button"
            onClick={() => onDelete(movie.id)}
            aria-label={`Delete ${movie.title}`}
            title="Delete movie"
          >
            <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
              <path d="M4.5 6h11m-9.8 0 .6 10h7.4l.6-10M8 6V4h4v2m-3 3v4m2-4v4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="movie-details">
        <div className="movie-title-row">
          <h3 title={movie.title}>{movie.title}</h3>
          <span className="card-kicker">FILM</span>
        </div>
        <p>{movie.description || "No description added yet."}</p>
      </div>
    </article>
  );
}

export default MovieCard;
