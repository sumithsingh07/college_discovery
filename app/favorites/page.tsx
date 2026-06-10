"use client";

import { useEffect, useState } from "react";

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);

  useEffect(() => {
    const data = JSON.parse(
      localStorage.getItem("favorites") || "[]"
    );

    setFavorites(data);
  }, []);

  return (
    <main className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-3xl font-bold text-black mb-6">
        Saved Colleges
      </h1>

      {favorites.length === 0 ? (
        <p className="text-black">No saved colleges.</p>
      ) : (
        favorites.map((college, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-lg shadow mb-4"
          >
            <h2 className="text-xl font-bold text-black">
              {college.name}
            </h2>

            <p className="text-gray-700">
              📍 {college.location}
            </p>

            <p className="text-gray-700">
              💰 ₹{college.fees}
            </p>
          </div>
        ))
      )}
    </main>
  );
}