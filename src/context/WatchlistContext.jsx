import { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [myMovies, setMyMovies] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("myMovies") || "[]");
    setMyMovies(stored);
  }, []);

  const addMovie = (movie) => {
    const newMovie = {
      imdbID: movie?.imdbID,
      Title: movie?.Title,
      Poster: movie?.Poster,
    };

    setMyMovies((prev) => {
      if (prev.some((m) => m.imdbID === newMovie.imdbID)) return prev;

      const updated = [...prev, newMovie];
      localStorage.setItem("myMovies", JSON.stringify(updated));
      return updated;
    });
  };

  const removeMovie = (imdbID) => {
    setMyMovies((prev) => {
      const updated = prev.filter((m) => m.imdbID !== imdbID);
      localStorage.setItem("myMovies", JSON.stringify(updated));
      return updated;
    });
  };

  const alreadyAdded = (imdbID) => {
    return myMovies.some((m) => m.imdbID === imdbID);
  };

  return (
    <WatchlistContext.Provider value={{ myMovies, addMovie, removeMovie, alreadyAdded }}>
      {children}
    </WatchlistContext.Provider>
  );
}

// Custom hook to use watchlist
export const useWatchlist = () => useContext(WatchlistContext);
