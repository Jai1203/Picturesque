"use client";

import { useState } from "react";

type Movie = {
  id: number;
  title: string;
  poster: string;
};

const MOVIES: Movie[] = [
  {
    id: 603,
    title: "The Matrix",
    poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
  {
    id: 550,
    title: "Fight Club",
    poster: "https://image.tmdb.org/t/p/w500/a26cQPRhJPX6GbWfQbvZdrrp9j9.jpg",
  },
  {
    id: 27205,
    title: "Inception",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
  {
    id: 157336,
    title: "Interstellar",
    poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    id: 19404,
    title: "Dilwale Dulhania Le Jayenge",
    poster: "https://image.tmdb.org/t/p/w500/2CAL2433ZeIihfX1Hb2139CX0pW.jpg",
  },
];

export default function MovieSelect({
  onChange,
}: {
  onChange: (ids: number[]) => void;
}) {
  const [selected, setSelected] = useState<number[]>([]);

  function toggleMovie(id: number) {
    const updated = selected.includes(id)
      ? selected.filter((m) => m !== id)
      : [...selected, id];

    setSelected(updated);
    onChange(updated);
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
      {MOVIES.map((movie) => (
        <button
          key={movie.id}
          onClick={() => toggleMovie(movie.id)}
          className={`rounded-xl overflow-hidden border-2 transition ${
            selected.includes(movie.id)
              ? "border-green-500 scale-105"
              : "border-transparent hover:scale-105"
          }`}
        >
          <img
            src={movie.poster}
            alt={movie.title}
            className="w-full h-64 object-cover"
          />
          <div className="bg-black p-2 text-center text-sm">
            {movie.title}
          </div>
        </button>
      ))}
    </div>
  );
}







