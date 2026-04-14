import { useState, useEffect } from "react";
import "./App.css";

function App() {
  // Loads saved movies from localStorage on first render, or defaults to an empty array
  const [movies, setMovies] = useState(
    JSON.parse(localStorage.getItem("movies")) || []
  );

  // Tracks the value typed into the "Title" input field
  const [title, setTitle] = useState("");

  // Tracks the value typed into the "Genre" input field
  const [genre, setGenre] = useState("");

  // Tracks the value typed into the "Year" input field
  const [year, setYear] = useState("");

  // Tracks the star rating the user has selected (0 = none selected yet)
  const [rating, setRating] = useState(0);

  // Tracks which star the mouse is currently hovering over (for visual highlight effect)
  const [hovered, setHovered] = useState(0);

  // Tracks which filter tab is active: "All", "Watched", or "Not Watched"
  const [filter, setFilter] = useState("All");

  // Tracks whether dark mode is enabled (true = dark, false = light)
  const [darkMode, setDarkMode] = useState(true);

  // Runs whenever the movies list changes — saves the updated list to localStorage
  // so data persists even after the page is refreshed
  useEffect(() => {
    localStorage.setItem("movies", JSON.stringify(movies));
  }, [movies]);

  // Runs whenever darkMode changes — adds or removes the "dark" CSS class on <body>
  // which triggers the dark/light theme styles defined in App.css
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Handles the form submission when the user clicks "Add Movie"
  // Validates that all fields are filled, then adds the new movie to the list
  // After adding, resets all input fields back to their empty/default state
  function addMovie(e) {
    e.preventDefault(); // Prevents the page from refreshing on form submit

    // Validation checks — alerts the user if any required field is missing
    if (!title) {
      alert("Title is required!");
      return;
    }
    if (!genre) {
      alert("Genre is required");
      return;
    }
    if (!year) {
      alert("Year is required");
      return;
    }
    if (!rating) {
      alert("Rating is required");
      return;
    }

    // Creates a new movie object and appends it to the existing movies array
    // Date.now() generates a unique ID based on the current timestamp
    setMovies([...movies, { id: Date.now(), title, genre, year, rating, watched: false }]);

    // Resets all input fields so the form is blank and ready for the next entry
    setTitle("");
    setGenre("");
    setYear("");
    setRating(0);
  }

  // Flips the "watched" status of a specific movie (true → false or false → true)
  // Finds the movie by its ID and updates only that one, leaving others unchanged
  function toggleWatched(id) {
    setMovies(movies.map((movie) =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    ));
  }

  // Removes a specific movie from the list permanently by filtering it out using its ID
  function deleteMovie(id) {
    setMovies(movies.filter((movie) => movie.id !== id));
  }

  // Filters the movies array based on the active filter tab:
  // "Watched"     → shows only movies marked as watched
  // "Not Watched" → shows only movies not yet watched
  // "All"         → shows every movie regardless of watched status
  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Not Watched") return !movie.watched;
    return true;
  });

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>

      <div className="header">
        <h1>🎞️ Movie Watchlist 🎥</h1>
        <button className="btn-theme" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <form className="form-card" onSubmit={addMovie}>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <select value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="" disabled hidden>Select Genre</option>
          <option value="Action">Action</option>
          <option value="Comedy">Comedy</option>
          <option value="Drama">Drama</option>
          <option value="Horror">Horror</option>
          <option value="Romance">Romance</option>
          <option value="Sci-Fi">Sci-Fi</option>
          <option value="Thriller">Thriller</option>
        </select>
        <select value={year} onChange={(e) => setYear(e.target.value)}>
          <option value="" disabled hidden>Select Year</option>
          {Array.from({ length: 147 }, (_, i) => new Date().getFullYear() - i).map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>

        {/* Star picker in the form — hover lights up stars, click locks the rating */}
        <div className="star-picker">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${star <= (hovered || rating) ? "filled" : ""}`}
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(0)}
              onClick={() => setRating(star)}
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit" className="btn-primary">Add Movie</button>
      </form>

      <div className="filters">
        {["All", "Watched", "Not Watched"].map((f) => (
          <button
            key={f}
            className={`filter-btn ${filter === f ? "active" : ""}`}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="movie-list">
        {filteredMovies.map((movie) => (
          <div className="movie-item" key={movie.id}>
            <div className="movie-info">
              <div className="movie-title">{movie.title}</div>
              <div className="movie-meta">{movie.genre} · {movie.year}</div>
              {/* Stars display on the card — filled up to the movie's rating */}
              <div className="star-display">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`star-sm ${star <= movie.rating ? "filled" : ""}`}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
            <button
              className={`btn-status ${movie.watched ? "watched" : "notwatched"}`}
              onClick={() => toggleWatched(movie.id)}
            >
              {movie.watched ? "✓ Watched" : "✕ Not Watched"}
            </button>
            <button className="btn-sm btn-delete" onClick={() => deleteMovie(movie.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>
  );
}

export default App;