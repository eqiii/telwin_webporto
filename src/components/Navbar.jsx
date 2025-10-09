export default function Navbar() {
  return (
    <nav className="navbar w-full py-7 flex items-center justify-between bg-gray-800 fixed top-0 left-0 z-50">
      <h1 className="text-red-600 text-2xl font-bold tracking-wide">🎬 MovieBase</h1>
      <div className="space-x-6 text-sm">
        <a href="#">Home</a>
        <a href="#">Categories</a>
        <a href="#">Favorites</a>
      </div>
    </nav>
  );
}
