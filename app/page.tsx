"use client";

import { useEffect, useState } from "react";

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  description: string;
}

export default function Home() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchColleges = async () => {
      try {
        const response = await fetch("/api/colleges");
        const data = await response.json();
        setColleges(data);
      } catch (error) {
        console.error("Error fetching colleges:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchColleges();
  }, []);

  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-blue-600 text-white py-6 shadow">
        <div className="max-w-6xl mx-auto px-4">
          <h1 className="text-4xl font-bold">
            College Discovery Platform
          </h1>
          <p className="mt-2 text-blue-100">
            Find, compare and explore colleges
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Search */}
        <input
          type="text"
          placeholder="Search colleges..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-4 border rounded-lg shadow-sm bg-white mb-8"
        />

        {/* Loading */}
        {loading && (
          <div className="text-center text-lg">
            Loading colleges...
          </div>
        )}

        {/* No Results */}
        {!loading && filteredColleges.length === 0 && (
          <div className="text-center text-gray-500">
            No colleges found
          </div>
        )}

        {/* College Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredColleges.map((college) => (
            <div
              key={college.id}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <h2 className="text-2xl font-bold mb-2">
                {college.name}
              </h2>

              <p className="text-black">
                📍 {college.location}
              </p>

              <p className="mb-2">
                💰 Fees: ₹{college.fees.toLocaleString()}
              </p>

              <p className="mb-3">
                ⭐ Rating: {college.rating}
              </p>

              <p className="text-black">
                {college.description}
              </p>

              <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}