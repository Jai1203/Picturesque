const TMDB_API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

export async function getMovieDetails(id: number) {
  const res = await fetch(
    `${BASE}/movie/${id}?api_key=${TMDB_API_KEY}&append_to_response=credits`
  );
  return res.json();
}

export function getPosterUrl(path: string | null) {
  return path
    ? `https://image.tmdb.org/t/p/w500${path}`
    : null;
}

export function getProfileUrl(path: string | null) {
  return path
    ? `https://image.tmdb.org/t/p/w185${path}`
    : null;
}
