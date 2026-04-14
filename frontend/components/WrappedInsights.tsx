"use client";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { getProfileUrl } from "../lib/tmdb";
import { Movie } from "../types/movie";

const COLORS = ["#8b5cf6", "#22c55e", "#f97316", "#06b6d4", "#ec4899"];

export default function WrappedInsights({
  recommendations,
}: {
  recommendations: Movie[];
}) {
  /* ---------- GENRES ---------- */
  const genreMap: Record<string, number> = {};

  recommendations.forEach((m) =>
    m.genres?.forEach((g) => {
      genreMap[g.name] = (genreMap[g.name] || 0) + 1;
    })
  );

  const genreData = Object.entries(genreMap).map(([name, value]) => ({
    name,
    value,
  }));

  /* ---------- ACTORS (TOP 5) ---------- */
  const actorMap: Record<
    string,
    { count: number; photo: string | null }
  > = {};

  recommendations.forEach((m) =>
    m.credits?.cast.slice(0, 7).forEach((a) => {
      if (!actorMap[a.name]) {
        actorMap[a.name] = {
          count: 0,
          photo: a.profile_path,
        };
      }
      actorMap[a.name].count++;
    })
  );

  const topActors = Object.entries(actorMap)
    .sort((a, b) => b[1].count - a[1].count)
    .slice(0, 5);

  /* ---------- MOODS ---------- */
  const mood = { Dark: 0, Emotional: 0, "Mind-Bending": 0 };

  recommendations.forEach((m) => {
    const t = m.overview?.toLowerCase() || "";
    if (t.match(/dark|crime|death|war|violence|revenge/)) mood.Dark++;
    if (t.match(/love|family|emotion|relationship|heart/))
      mood.Emotional++;
    if (t.match(/time|dream|mind|space|reality|memory/))
      mood["Mind-Bending"]++;
  });

  const moodData = Object.entries(mood).map(([name, value]) => ({
    name,
    value,
  }));

  return (
    <div className="space-y-20 mt-16">
      {/* GENRE PIE */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">
          🎭 Genre Distribution
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={genreData} dataKey="value" label>
              {genreData.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </section>

      {/* ACTORS */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">
          ⭐ Actors You Vibe With
        </h3>

        <div className="flex flex-wrap gap-6">
          {topActors.map(([name, d]) => (
            <div
              key={name}
              className="w-[150px] text-center transition hover:scale-105"
            >
              {d.photo ? (
                <img
                  src={getProfileUrl(d.photo)!}
                  className="w-full h-[220px] object-cover rounded-xl mb-3"
                />
              ) : (
                <div className="w-full h-[220px] bg-slate-700 rounded-xl mb-3" />
              )}
              <p className="text-sm font-medium">{name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MOODS */}
      <section>
        <h3 className="text-2xl font-semibold mb-6">
          🧠 Mood Breakdown
        </h3>
        <div className="flex gap-6">
          {moodData.map((m) => (
            <div
              key={m.name}
              className="flex-1 bg-black/40 rounded-xl p-6 text-center"
            >
              <p className="text-lg">{m.name}</p>
              <p className="text-4xl mt-2">{m.value}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
