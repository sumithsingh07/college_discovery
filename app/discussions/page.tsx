"use client";

import { useState } from "react";

interface Discussion {
  id: number;
  question: string;
  answer: string;
}

export default function DiscussionsPage() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [discussions, setDiscussions] = useState<Discussion[]>([
    {
      id: 1,
      question: "Is VIT good for placements?",
      answer: "Yes, VIT has strong placement records.",
    },
    {
      id: 2,
      question: "Which is better, VIT or SRM?",
      answer: "Both are good, compare based on fees and placements.",
    },
  ]);

  const addQuestion = () => {
    if (!question.trim()) return;

    setDiscussions([
      ...discussions,
      {
        id: Date.now(),
        question,
        answer: "",
      },
    ]);

    setQuestion("");
  };

  const addAnswer = () => {
    if (!answer.trim() || selectedId === null) return;

    setDiscussions(
      discussions.map((d) =>
        d.id === selectedId
          ? { ...d, answer }
          : d
      )
    );

    setAnswer("");
    setSelectedId(null);
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-black mb-8">
          Q&A Discussions
        </h1>

        {/* Ask Question */}
        <div className="bg-white p-6 rounded-lg shadow mb-6">
          <h2 className="text-xl font-bold text-black mb-4">
            Ask a Question
          </h2>

          <input
            type="text"
            placeholder="Enter your question..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            className="w-full border p-3 rounded text-black"
          />

          <button
            onClick={addQuestion}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          >
            Post Question
          </button>
        </div>

        {/* Browse Discussions */}
        {discussions.map((discussion) => (
          <div
            key={discussion.id}
            className="bg-white p-6 rounded-lg shadow mb-4"
          >
            <h3 className="font-bold text-black">
              Q: {discussion.question}
            </h3>

            <p className="mt-2 text-gray-700">
              A: {discussion.answer || "No answers yet"}
            </p>

            <button
              onClick={() => setSelectedId(discussion.id)}
              className="mt-3 bg-green-600 text-white px-3 py-2 rounded"
            >
              Answer
            </button>
          </div>
        ))}

        {/* Answer Form */}
        {selectedId && (
          <div className="bg-white p-6 rounded-lg shadow mt-6">
            <h2 className="text-xl font-bold text-black mb-4">
              Add Answer
            </h2>

            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="w-full border p-3 rounded text-black"
              rows={4}
            />

            <button
              onClick={addAnswer}
              className="mt-4 bg-purple-600 text-white px-4 py-2 rounded"
            >
              Submit Answer
            </button>
          </div>
        )}
      </div>
    </main>
  );
}