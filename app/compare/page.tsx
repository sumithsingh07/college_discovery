"use client";

import { useEffect, useState } from "react";

interface College {
  id: string;
  name: string;
  location: string;
  fees: number;
  rating: number;
  description: string;
  imageUrl: string;
}

export default function ComparePage() {
  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadColleges();
  }, []);

  const loadColleges = async () => {
    try {
      const response = await fetch("/api/colleges");

      if (!response.ok) {
        throw new Error("Failed to load colleges");
      }

      const data = await response.json();
      setColleges(data);
    } catch (error) {
      console.error("Error loading colleges:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleCollege = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(
        selectedIds.filter((collegeId) => collegeId !== id)
      );
    } else {
      if (selectedIds.length >= 3) {
        alert("You can compare a maximum of 3 colleges.");
        return;
      }

      setSelectedIds([...selectedIds, id]);
    }
  };

  const selectedColleges = colleges.filter((college) =>
    selectedIds.includes(college.id)
  );

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold text-center text-black mb-3">
          Compare Colleges
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Select up to 3 colleges to compare.
        </p>

        {loading && (
          <p className="text-center text-black">
            Loading colleges...
          </p>
        )}

        {!loading && (
          <>
            {/* College Selection */}
            <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-black mb-5">
                Select Colleges
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {colleges.map((college) => (
                  <label
                    key={college.id}
                    className={`border rounded-lg p-4 cursor-pointer transition ${
                      selectedIds.includes(college.id)
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(college.id)}
                        onChange={() => toggleCollege(college.id)}
                        className="mt-1"
                      />

                      <div>
                        <h3 className="font-bold text-black">
                          {college.name}
                        </h3>

                        <p className="text-gray-600 text-sm">
                          {college.location}
                        </p>

                        <p className="text-gray-600 text-sm">
                          ⭐ {college.rating}
                        </p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Comparison */}
            {selectedColleges.length === 0 && (
              <div className="bg-white rounded-xl shadow-lg p-10 text-center">
                <p className="text-gray-600">
                  Select colleges above to start comparing.
                </p>
              </div>
            )}

            {selectedColleges.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-blue-600 text-white">
                      <th className="border p-4 text-left">
                        Feature
                      </th>

                      {selectedColleges.map((college) => (
                        <th
                          key={college.id}
                          className="border p-4 text-left"
                        >
                          {college.name}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    <tr>
                      <td className="border p-4 font-semibold text-black">
                        Location
                      </td>

                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="border p-4 text-gray-700"
                        >
                          {college.location}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold text-black">
                        Fees
                      </td>

                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="border p-4 text-gray-700"
                        >
                          ₹{college.fees.toLocaleString()}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold text-black">
                        Rating
                      </td>

                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="border p-4 text-gray-700"
                        >
                          ⭐ {college.rating}
                        </td>
                      ))}
                    </tr>

                    <tr>
                      <td className="border p-4 font-semibold text-black">
                        Description
                      </td>

                      {selectedColleges.map((college) => (
                        <td
                          key={college.id}
                          className="border p-4 text-gray-700"
                        >
                          {college.description}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}