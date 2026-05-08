import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            💼
          </div>

          <h1 className="text-xl font-bold">
            Job<span className="text-blue-600">Portal</span>
          </h1>
        </Link>

        <nav className="flex gap-2">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg ${
              pathname === "/"
                ? "bg-blue-50 text-blue-700"
                : "hover:bg-gray-100"
            }`}
          >
            All Jobs
          </Link>

          <Link
            to="/add"
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Post Job
          </Link>
        </nav>
      </div>
    </header>
  );
}