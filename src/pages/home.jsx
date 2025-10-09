import { movies } from "../data/movie";
import MovieCard from "../components/moviecard";

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-white text-3xl font-bold mb-6">Daftar Film</h1>
        <div className="grid gap-8 grid-cols-1 sm:grid-cols-4 md:grid-cols-3 lg:grid-cols-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </div>
    </div>
  );
}
