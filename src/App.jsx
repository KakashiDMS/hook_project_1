import { useEffect, useMemo, useState } from "react";
import Filter from "./components/Filter.jsx";
import MovieForm from "./components/MovieForm.jsx";
import MovieList from "./components/MovieList.jsx";

const STORAGE_KEY = "screen-shelf-movies";

const starterMovies = [
  {
    id: "starter-1",
    title: "The Grand Budapest Hotel",
    description:
      "A legendary concierge and his young protégé become tangled in a story of friendship, art, and a stolen masterpiece.",
    posterURL:
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=800&q=85",
    rating: 4.8,
  },
  {
    id: "starter-2",
    title: "Moonlight",
    description:
      "Three defining chapters trace a young man's search for identity, connection, and a place to call home.",
    posterURL:
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=800&q=85",
    rating: 4.7,
  },
  {
    id: "starter-3",
    title: "Perfect Days",
    description:
      "A quiet portrait of a Tokyo cleaner who finds unexpected beauty in the rituals of everyday life.",
    posterURL:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=800&q=85",
    rating: 4.5,
  },
];

function loadMovies() {
  try {
    const savedMovies = window.localStorage.getItem(STORAGE_KEY);
    if (savedMovies === null) return starterMovies;

    const parsedMovies = JSON.parse(savedMovies);
    if (!Array.isArray(parsedMovies)) {
      throw new Error("Saved movie data must be a list.");
    }

    return parsedMovies;
  } catch (error) {
    console.error("Could not load movies from localStorage.", error);
    return starterMovies;
  }
}

function createMovieId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function App() {
  const [movies, setMovies] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("0");
  const [editingMovie, setEditingMovie] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    setMovies(loadMovies());
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
    } catch (error) {
      console.error("Could not save movies to localStorage.", error);
    }
  }, [movies, isLoaded]);

  const filteredMovies = useMemo(() => {
    const searchTerm = titleFilter.trim().toLocaleLowerCase();
    const minimumRating = Number(ratingFilter);

    return movies.filter((movie) => {
      const matchesTitle = movie.title.toLocaleLowerCase().includes(searchTerm);
      const matchesRating = Number(movie.rating) >= minimumRating;
      return matchesTitle && matchesRating;
    });
  }, [movies, titleFilter, ratingFilter]);

  function openAddForm() {
    setEditingMovie(null);
    setIsFormOpen(true);
  }

  function openEditForm(movie) {
    setEditingMovie(movie);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingMovie(null);
  }

  function saveMovie(movieDetails) {
    if (editingMovie) {
      setMovies((currentMovies) =>
        currentMovies.map((movie) =>
          movie.id === editingMovie.id
            ? { ...movie, ...movieDetails }
            : movie,
        ),
      );
    } else {
      setMovies((currentMovies) => [
        { ...movieDetails, id: createMovieId() },
        ...currentMovies,
      ]);
    }
    closeForm();
  }

  function deleteMovie(movieId) {
    setMovies((currentMovies) =>
      currentMovies.filter((movie) => movie.id !== movieId),
    );
  }

  const averageRating = movies.length
    ? (
        movies.reduce((total, movie) => total + Number(movie.rating), 0) /
        movies.length
      ).toFixed(1)
    : "—";

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-black/10">
        <div className="page-shell flex items-center justify-between py-5">
          <a className="brand-mark" href="/" aria-label="Screen Shelf home">
            <span className="brand-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>screen<span className="font-normal text-black/45">shelf</span></span>
          </a>
          <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-black/45 sm:block">
            Your personal watchlist
          </span>
          <button className="button button-dark button-small" onClick={openAddForm}>
            <span aria-hidden="true" className="text-lg leading-none">+</span>
            Add a title
          </button>
        </div>
      </header>

      <main className="page-shell pb-20">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THE GOOD STUFF, ALL IN ONE PLACE</p>
            <h1>Your screen.<br /><span>Your stories.</span></h1>
            <p className="hero-description">
              A little home for the films and shows that stay with you.
              Keep your favorites close.
            </p>
            <button className="button button-lime hero-button" onClick={openAddForm}>
              Add to your shelf <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="art-glow" />
            <div className="art-frame">
              <div className="art-sky" />
              <div className="art-sun" />
              <div className="art-mountain art-mountain-back" />
              <div className="art-mountain art-mountain-front" />
              <div className="art-ground" />
              <span className="art-label">A GOOD STORY<br />NEVER LEAVES</span>
              <span className="art-number">01 — 03</span>
            </div>
            <span className="art-caption">a collection in progress</span>
          </div>
        </section>

        <section className="collection-section" aria-labelledby="collection-title">
          <div className="collection-heading">
            <div>
              <p className="eyebrow">THE COLLECTION</p>
              <h2 id="collection-title">On your shelf <span className="count-pill">{movies.length}</span></h2>
            </div>
            <div className="collection-stat">
              <span className="stat-star" aria-hidden="true">★</span>
              <span><strong>{averageRating}</strong><small> average rating</small></span>
            </div>
          </div>

          <Filter
            title={titleFilter}
            rating={ratingFilter}
            onTitleChange={setTitleFilter}
            onRatingChange={setRatingFilter}
          />

          <MovieList
            movies={filteredMovies}
            onEdit={openEditForm}
            onDelete={deleteMovie}
            hasFilters={Boolean(titleFilter.trim()) || ratingFilter !== "0"}
            onClearFilters={() => {
              setTitleFilter("");
              setRatingFilter("0");
            }}
            onAdd={openAddForm}
          />
        </section>
      </main>

      {isFormOpen && (
        <MovieForm
          movie={editingMovie}
          onSubmit={saveMovie}
          onClose={closeForm}
        />
      )}
      <footer className="page-shell footer">
        <span>Made for the stories worth keeping.</span>
        <span>SCREEN SHELF <span className="footer-dot">•</span> YOUR PERSONAL ARCHIVE</span>
      </footer>
    </div>
  );
}

export default App;
