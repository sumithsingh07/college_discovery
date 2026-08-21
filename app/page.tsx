"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
const addFavorite = (college: College) => {
  const saved = JSON.parse(
    localStorage.getItem("favorites") || "[]"
  );

  saved.push(college);

  localStorage.setItem(
    "favorites",
    JSON.stringify(saved)
  );

  alert(`${college.name} saved successfully!`);
};
interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  description: string;
  imageUrl: string;
}

export default function Home() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorites, setFavorites] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const collegesPerPage = 6;

  useEffect(() => {
    fetchColleges();
  }, []);
  useEffect(() => {
    const saved = localStorage.getItem("favorites");

    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  const fetchColleges = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/colleges");

      if (!response.ok) {
        throw new Error("Failed to load colleges");
      }

      const data = await response.json();

      if (!Array.isArray(data)) {
        throw new Error("Invalid college data");
      }

      setColleges(data);
    } catch (error) {
      console.error("Error fetching colleges:", error);
      setError("Unable to load colleges. Please try again.");
      setColleges([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredColleges = colleges
    .filter((college) =>
      college.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((college) =>
      locationFilter ? college.location === locationFilter : true
    )
    .sort((a, b) => {
      if (sortBy === "fees-low") return a.fees - b.fees;
      if (sortBy === "fees-high") return b.fees - a.fees;
      if (sortBy === "rating-high") return b.rating - a.rating;
      return 0;
    });

  const totalPages = Math.ceil(
    filteredColleges.length / collegesPerPage
  );

  const paginatedColleges = filteredColleges.slice(
    (currentPage - 1) * collegesPerPage,
    currentPage * collegesPerPage
  );
  const toggleFavorite = (collegeId: string) => {
    let updatedFavorites: string[];

    if (favorites.includes(collegeId)) {
      updatedFavorites = favorites.filter((id) => id !== collegeId);
    } else {
      updatedFavorites = [...favorites, collegeId];
    }

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );
  };
  return (
    <main className="min-h-screen bg-gray-100">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-14">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-5xl font-bold mb-4">
            College Discovery Platform
          </h1>

          <p className="text-lg mb-6">
            Explore, compare and discover the best colleges.
          </p>

          <div className="flex gap-4">
            <Link href="/compare">
              <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-lg font-semibold">
                Compare Colleges
              </button>
            </Link>

            <Link href="/favorites">
              <button className="bg-pink-600 hover:bg-pink-700 px-6 py-3 rounded-lg font-semibold">
                Favorites
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <h2 className="text-3xl font-bold text-blue-600">
              {colleges.length}+
            </h2>
            <p className="text-gray-700 mt-2">
              Colleges Available
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <h2 className="text-3xl font-bold text-green-600">
              4.5+
            </h2>
            <p className="text-gray-700 mt-2">
              Average Rating
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <h2 className="text-3xl font-bold text-purple-600">
              Compare
            </h2>
            <p className="text-gray-700 mt-2">
              Multiple Colleges
            </p>
          </div>
        </div>
      </section>

      {/* Search + Filters */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          <input
            type="text"
            placeholder="Search colleges..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            className="border rounded-lg p-3 bg-white text-black"
          />

          <select
            value={locationFilter}
            onChange={(e) => {
              setLocationFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="border rounded-lg p-3 bg-white text-black"
          >
            <option value="">All Locations</option>

            {[...new Set(colleges.map((c) => c.location))].map(
              (location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              )
            )}
          </select>

          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value);
              setCurrentPage(1);
            }}
            className="border rounded-lg p-3 bg-white text-black"
          >
            <option value="">Sort By</option>
            <option value="fees-low">
              Fees: Low to High
            </option>
            <option value="fees-high">
              Fees: High to Low
            </option>
            <option value="rating-high">
              Rating: High to Low
            </option>
          </select>
        </div>

        {loading && (
          <p className="text-center text-lg text-black">
            Loading colleges...
          </p>
        )}
        {!loading && error && (
          <div className="bg-red-100 border border-red-400 text-red-700 p-5 rounded-lg text-center">
            <p className="font-semibold">{error}</p>

            <button
              onClick={fetchColleges}
              className="mt-3 bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paginatedColleges.map((college) => (
              <div
                key={college.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
              >
                <img
                  src={
                    college.imageUrl ||
                    "https://via.placeholder.com/400x250?text=College"
                  }
                  alt={college.name}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">
                  <h2 className="text-2xl font-bold text-black mb-2">
                    {college.name}
                  </h2>

                  <p className="text-gray-700 mb-1">
                    📍 {college.location}
                  </p>

                  <p className="text-gray-700 mb-1">
                    💰 ₹{college.fees.toLocaleString()}
                  </p>

                  <p className="text-gray-700 mb-3">
                    ⭐ {college.rating}
                  </p>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {college.description}
                  </p>

                  <Link href={`/college/${college.id}`}>
                    <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mb-2">
                      View Details
                    </button>
                  </Link>

                  <Link href="/compare">
                    <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg mb-2">
                      Compare
                    </button>
                  </Link>

                  <button
                    onClick={() => toggleFavorite(college.id)}
                    className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-lg"
                  >
                    {favorites.includes(college.id) ? "❤️ Saved" : "❤️ Save College"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && !error && filteredColleges.length === 0 && (
          <div className="bg-white rounded-xl shadow p-8 text-center">
            <h2 className="text-xl font-bold text-gray-800 mb-2">
              No colleges found
            </h2>

            <p className="text-gray-600 mb-4">
              Try changing your search or filters.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setLocationFilter("");
                setSortBy("");
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-10">
            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.max(prev - 1, 1)
                )
              }
              disabled={currentPage === 1}
              className="px-4 py-2 bg-gray-300 rounded-lg disabled:opacity-50"
            >
              Previous
            </button>

            <span className="font-semibold text-black">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                setCurrentPage((prev) =>
                  Math.min(prev + 1, totalPages)
                )
              }
              disabled={currentPage === totalPages}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}