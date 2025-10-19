import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-xl font-bold tracking-wide">MyApp</h1>
        <nav className="flex gap-4">
          <Link
            to="/login"
            className="px-4 py-2 rounded-md text-gray-300 hover:text-white hover:bg-gray-700 transition"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-md text-white font-medium transition"
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}
