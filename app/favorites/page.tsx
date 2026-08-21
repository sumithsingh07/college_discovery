"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  description: string;
  imageUrl: string;
}

export default function FavoritesPage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      const saved = localStorage.getItem("favorites");

      if (!saved) {
        setColleges([]);
        return;
      }

      const favoriteIds: string[] = JSON.parse(saved);

      const response = await fetch("/api/colleges");

      if (!response.ok) {
        throw new Error("Failed to load colleges");
      }

      const data: College[] = await response.json();

      const favoriteColleges = data.filter((college) =>
        favoriteIds.includes(college.id)
      );

      setColleges(favoriteColleges);
    } catch (error) {
      console.error("Error loading favorites:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeFavorite = (id: string) => {
    const saved = localStorage.getItem("favorites");

    if (!saved) return;

    const favoriteIds: string[] = JSON.parse(saved);

    const updated = favoriteIds.filter(
      (favoriteId) => favoriteId !== id
    );

    localStorage.setItem("favorites", JSON.stringify(updated));

    setColleges((current) =>
      current.filter((college) => college.id !== id)
    );
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center text-black mb-8">
        ❤️ Favorite Colleges
      </h1>

      {loading && (
        <p className="text-center text-black">
          Loading favorites...
        </p>
      )}

      {!loading && colleges.length === 0 && (
        <div className="bg-white rounded-xl shadow-lg p-10 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            No Favorites Yet
          </h2>

          <p className="text-gray-600 mb-6">
            Add colleges to your favorites from the homepage.
          </p>

          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
          >
            Explore Colleges
          </Link>
        </div>
      )}

      {!loading && colleges.length > 0 && (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colleges.map((college) => (
            <div
              key={college.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden"
            >
              <img
                src={college.imageUrl}
                alt={college.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <h2 className="text-2xl font-bold text-black mb-2">
                  {college.name}
                </h2>

                <p className="text-gray-700">
                  📍 {college.location}
                </p>

                <p className="text-gray-700">
                  💰 ₹{college.fees.toLocaleString()}
                </p>

                <p className="text-gray-700 mb-4">
                  ⭐ {college.rating}
                </p>

                <Link
                  href={`/college/${college.id}`}
                  className="block text-center w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mb-2"
                >
                  View Details
                </Link>

                <button
                  onClick={() => removeFavorite(college.id)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
                >
                  Remove Favorite
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}