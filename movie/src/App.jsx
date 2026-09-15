
import { useState } from "react";
import "./App.css";

const API_KEY = "thewdb"; // Replace with your key from omdbapi.com - free

function App() {
  const [query, setQuery] = useState("Avengers");
  const [movies, setMovies] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const searchMovies = async () => {
    if (!query) return;
    setLoading(true);
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`);
    const data = await res.json();
    setMovies(data.Response === "True" ? data.Search : []);
    setLoading(false);
  };

  const getDetails = async (id) => {
    const res = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`);
    const data = await res.json();
    setSelected(data);
  };

  return (
    <div className="app">
    <header>
        <h1>🎬 Movie Search App</h1>
        <div className="search">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchMovies()}
            placeholder="Search movie..."
          />
          <button onClick={searchMovies}>Search</button>
     </div>
    </header>

   {loading ? <p className="status">Loading...</p> : null}

  <div className="grid">
   {movies.map((m) => (
   <div key={m.imdbID} className="card" onClick={() => getDetails(m.imdbID)}>
     <img src={m.Poster !== "N/A" ? m.Poster : "https://via.placeholder.com/300x450?text=No+Image"} alt={m.Title} />
     <h3>{m.Title}</h3>
    <p>{m.Year}</p>
     </div>
     ))}
  </div>

  {selected && (
  <div className="modal" onClick={() => setSelected(null)}>
  <div className="modal-box" onClick={(e) => e.stopPropagation()}>
  <button className="close" onClick={() => setSelected(null)}>×</button>
   <div className="details">
  <img src={selected.Poster} alt="" />
 <div>
   <h2>{selected.Title} ({selected.Year})</h2>
     <p><span>⭐ {selected.imdbRating}</span> | {selected.Runtime} | {selected.Genre}</p>
    <p><b>Director:</b> {selected.Director}</p>
    <p><b>Actors:</b> {selected.Actors}</p>
    <p className="plot">{selected.Plot}</p>
    <p><b>Language:</b> {selected.Language}</p>
    </div>
    </div>
    </div>
    </div>
    )}
    </div>
  );
}

export default App;