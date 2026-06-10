"use client";

import { useState } from "react";

export default function PredictorPage() {
  const [exam, setExam] = useState("JEE Main");
  const [rank, setRank] = useState("");
  const [results, setResults] = useState<string[]>([]);

  const predictCollege = () => {
    const rankNumber = Number(rank);

    if (!rankNumber) {
      alert("Please enter a valid rank");
      return;
    }

    let colleges: string[] = [];

    if (rankNumber <= 10000) {
      colleges = [
        "IIT Madras",
        "IIT Delhi",
        "IIT Bombay",
      ];
    } else if (rankNumber <= 30000) {
      colleges = [
        "NIT Trichy",
        "NIT Surathkal",
        "NIT Warangal",
      ];
    } else if (rankNumber <= 50000) {
      colleges = [
        "VIT Vellore",
        "SRM University",
        "Amrita University",
      ];
    } else {
      colleges = [
        "Sathyabama University",
        "Saveetha Engineering College",
        "Hindustan Institute of Technology",
      ];
    }

    setResults(colleges);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center text-black mb-8">
          College Predictor Tool
        </h1>

        <div className="space-y-4">
          <div>
            <label className="block text-black font-semibold mb-2">
              Select Exam
            </label>

            <select
              value={exam}
              onChange={(e) => setExam(e.target.value)}
              className="w-full border p-3 rounded-lg text-black"
            >
              <option>JEE Main</option>
              <option>JEE Advanced</option>
              <option>BITSAT</option>
              <option>VITEEE</option>
            </select>
          </div>

          <div>
            <label className="block text-black font-semibold mb-2">
              Enter Rank
            </label>

            <input
              type="number"
              placeholder="Enter your rank"
              value={rank}
              onChange={(e) => setRank(e.target.value)}
              className="w-full border p-3 rounded-lg text-black"
            />
          </div>

          <button
            onClick={predictCollege}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
          >
            Predict Colleges
          </button>
        </div>

        {results.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-black mb-4">
              Recommended Colleges
            </h2>

            <div className="space-y-3">
              {results.map((college, index) => (
                <div
                  key={index}
                  className="bg-gray-100 p-4 rounded-lg text-black"
                >
                  {college}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}