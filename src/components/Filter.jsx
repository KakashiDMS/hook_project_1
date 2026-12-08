function Filter({ title, rating, onTitleChange, onRatingChange }) {
  return (
    <div className="filter-bar">
      <label className="search-field">
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
          <circle cx="8.8" cy="8.8" r="5.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="m13.2 13.2 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Search your collection"
          aria-label="Filter by title"
        />
        <kbd>⌘ K</kbd>
      </label>
      <label className="rating-filter">
        <span>RATING</span>
        <select
          value={rating}
          onChange={(event) => onRatingChange(event.target.value)}
          aria-label="Filter by minimum rating"
        >
          <option value="0">All ratings</option>
          <option value="4">4.0+ stars</option>
          <option value="4.5">4.5+ stars</option>
          <option value="5">5 stars</option>
        </select>
        <span className="select-chevron" aria-hidden="true">⌄</span>
      </label>
    </div>
  );
}

export default Filter;
