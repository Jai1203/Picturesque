// frontend/lib/userMemory.ts

export type UserProfile = {
  id: string;
  createdAt: number;
  sessions: number;
  likedMovieIds: number[];
};

const KEY = "picturesque_user";

export function getUser(): UserProfile {
  if (typeof window === "undefined") {
    return {
      id: "guest",
      createdAt: Date.now(),
      sessions: 0,
      likedMovieIds: [],
    };
  }

  const raw = localStorage.getItem(KEY);
  if (!raw) {
    const user: UserProfile = {
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      sessions: 1,
      likedMovieIds: [],
    };
    localStorage.setItem(KEY, JSON.stringify(user));
    return user;
  }

  const user = JSON.parse(raw) as UserProfile;
  user.sessions += 1;
  localStorage.setItem(KEY, JSON.stringify(user));
  return user;
}

export function updateLikedMovies(ids: number[]) {
  const user = getUser();
  user.likedMovieIds = Array.from(new Set([...user.likedMovieIds, ...ids]));
  localStorage.setItem(KEY, JSON.stringify(user));
}
