export type Movie = {
  id: number;
  title: string;
  industry: string;

  poster_path?: string | null;

  genres?: {
    id: number;
    name: string;
  }[];

  credits?: {
    cast: {
      name: string;
      profile_path: string | null;
    }[];
  };

  overview?: string;
};
