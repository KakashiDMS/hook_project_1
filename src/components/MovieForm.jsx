import { useEffect, useState } from "react";

const emptyMovie = {
  title: "",
  description: "",
  posterURL: "",
  rating: "4",
};

function MovieForm({ movie, onSubmit, onClose }) {
  const [formData, setFormData] = useState(emptyMovie);
  const [error, setError] = useState("");

  useEffect(() => {
    setFormData(
      movie
        ? {
            title: movie.title,
            description: movie.description,
            posterURL: movie.posterURL,
            rating: String(movie.rating),
          }
        : emptyMovie,
    );
    setError("");
  }, [movie]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((currentData) => ({ ...currentData, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const title = formData.title.trim();
    const posterURL = formData.posterURL.trim();
    if (!title) {
      setError("Give your title a name before saving.");
      return;
    }
    if (posterURL) {
      try {
        const url = new URL(posterURL);
        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Unsupported poster URL protocol.");
        }
      } catch {
        setError("Enter a valid image URL, or leave the poster field empty.");
        return;
      }
    }

    onSubmit({
      title,
      description: formData.description.trim(),
      posterURL,
      rating: Number(formData.rating),
    });
  }

  return (
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="movie-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-form-title"
      >
        <div className="modal-heading">
          <div>
            <p className="eyebrow">{movie ? "MAKE IT YOURS" : "ADD TO YOUR COLLECTION"}</p>
            <h2 id="movie-form-title">{movie ? "Edit this title" : "A new favorite?"}</h2>
          </div>
          <button className="modal-close" type="button" onClick={onClose} aria-label="Close form">×</button>
        </div>

        <form onSubmit={handleSubmit}>
          <label className="form-field">
            <span>Title <b>*</b></span>
            <input
              autoFocus
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="What are we watching?"
              required
            />
          </label>
          <label className="form-field">
            <span>Poster image URL</span>
            <input
              name="posterURL"
              type="url"
              value={formData.posterURL}
              onChange={handleChange}
              placeholder="https://example.com/poster.jpg"
            />
          </label>
          <label className="form-field">
            <span>Your description</span>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What makes it worth remembering?"
              rows="3"
            />
          </label>
          <label className="form-field">
            <span>Your rating</span>
            <select name="rating" value={formData.rating} onChange={handleChange}>
              <option value="5">5 — unforgettable</option>
              <option value="4.5">4.5 — loved it</option>
              <option value="4">4 — really good</option>
              <option value="3.5">3.5 — pretty good</option>
              <option value="3">3 — worth a watch</option>
              <option value="2">2 — not for me</option>
              <option value="1">1 — skip it</option>
            </select>
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <button className="button button-outline" type="button" onClick={onClose}>Cancel</button>
            <button className="button button-dark" type="submit">{movie ? "Save changes" : "Add to shelf"} <span aria-hidden="true">↗</span></button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default MovieForm;
