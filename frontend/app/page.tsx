"use client";

import { useState } from "react";
import MovieSelect from "../components/MovieSelect";
import Wrapped from "../components/Wrapped";
import { getMovieDetails } from "../lib/tmdb";

type Movie = {
  id: number;
  title: string;
  industry: string;
  poster_path?: string | null;
  genres?: { name: string }[];
  credits?: { cast: { name: string }[] };
  overview?: string;
};

export default function HomePage() {
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [recommendations, setRecommendations] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [showWrapped, setShowWrapped] = useState(false);

  const userId = "demo-user";

  async function getRecommendations() {
    try {
      setLoading(true);

      // ✅ USE SELECTED IDS (fallback for testing)
      const watched =
        selectedIds.length > 0
          ? selectedIds
          : [603, 550, 155, 27205]; // fallback movies

      console.log("Sending watched:", watched);

      const res = await fetch("http://127.0.0.1:8001/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          liked_movie_ids: watched,
          user_id: userId
        })
      });

      const data = await res.json();

      console.log("API RESPONSE:", data);

      // ❗ IMPORTANT: check backend response
      if (!data || !Array.isArray(data.recommendations) || data.recommendations.length === 0) {
        alert("No recommendations received from backend");
        return;
      }

      // ✅ FETCH DETAILS FROM TMDB
      const enriched = await Promise.all(
        data.recommendations.map(async (movie: Movie) => {
          const details = await getMovieDetails(movie.id);

          return {
            ...movie,
            poster_path: details.poster_path ?? null,
            genres: details.genres ?? [],
            credits: details.credits ?? { cast: [] },
            overview: details.overview ?? "",
          };
        })
      );

      console.log("ENRICHED:", enriched);

      setRecommendations(enriched);
      setShowWrapped(true);

    } catch (err) {
      console.error("ERROR:", err);
      alert("Something went wrong. Check console.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold mb-6">🎬 Picturesque</h1>

      <MovieSelect onChange={setSelectedIds} />

      <div className="flex gap-4 mt-6">
        <button
          onClick={getRecommendations}
          disabled={loading}
          className="bg-blue-600 px-6 py-3 rounded-lg"
        >
          {loading ? "Loading..." : "Get AI Recommendations"}
        </button>

        <button
          onClick={() => setShowWrapped(v => !v)}
          className="bg-purple-600 px-6 py-3 rounded-lg"
        >
          {showWrapped ? "Hide Wrapped" : "View Wrapped"}
        </button>
      </div>

      {/* ✅ SHOW RECOMMENDATIONS */}
      {recommendations.length > 0 && (
        <div className="grid md:grid-cols-4 gap-6 mt-12">
          {recommendations.map(movie => (
            <div key={movie.id} className="bg-gray-900 rounded-xl p-4">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="rounded mb-3"
                />
              ) : (
                <div className="h-[350px] bg-gray-700 rounded mb-3" />
              )}
              <h3 className="font-semibold">{movie.title}</h3>
              <p className="text-sm text-gray-400">{movie.industry}</p>
            </div>
          ))}
        </div>
      )}

      {/* ✅ WRAPPED */}
      {showWrapped && recommendations.length > 0 && (
        <div className="mt-20">
          <Wrapped recommendations={recommendations} />
        </div>
      )}
    </main>
  );
}