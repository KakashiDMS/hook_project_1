import MovieCard from "./MovieCard.jsx";

function MovieList({ movies, onEdit, onDelete, hasFilters, onClearFilters, onAdd }) {
  if (!movies.length) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">✳</div>
        <h3>{hasFilters ? "Nothing found just yet." : "Your shelf is a blank canvas."}</h3>
        <p>
          {hasFilters
            ? "Try a different title or loosen up the rating filter."
            : "Add the movies and shows you love, and keep your favorites close."}
        </p>
        {hasFilters ? (
          <button className="button button-outline" onClick={onClearFilters}>Clear filters</button>
        ) : (
          <button className="button button-dark" onClick={onAdd}>Add your first title <span aria-hidden="true">↗</span></button>
        )}
      </div>
    );
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default MovieList;
