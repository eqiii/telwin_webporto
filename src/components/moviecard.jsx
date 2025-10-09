export default function MovieCard({ movie }) {
  return (
    <div className="w-full bg-neutral-900 rounded-lg overflow-hidden shadow hover:scale-105 transition-transform">
      <img src={movie.image} alt={movie.title} className="w-full h-64 object-cover" />
      <div className="p-3 text-white">
        <h2 className="text-lg font-semibold">{movie.title}</h2>
        <p className="text-gray-400 text-sm">{movie.genre}</p>
        <p className="text-yellow-400 mt-1">⭐ {movie.rating}</p>
      </div>
    </div>
  );
}
