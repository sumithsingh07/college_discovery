import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CollegeDetails({
  params,
}: PageProps) {
  const { id } = await params;

  const college = await prisma.college.findUnique({
    where: { id },
  });

  if (!college) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="bg-white shadow-lg rounded-xl p-8 mb-6">
          <h1 className="text-4xl font-bold text-black mb-4">
            {college.name}
          </h1>

          <p className="text-lg text-gray-700 mb-2">
            📍 Location: {college.location}
          </p>

          <p className="text-lg text-gray-700 mb-2">
            💰 Fees: ₹{college.fees.toLocaleString()}
          </p>

          <p className="text-lg text-gray-700">
            ⭐ Rating: {college.rating}
          </p>
        </div>

        {/* Overview */}
        <div className="bg-white shadow-lg rounded-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-black mb-4">
            Overview
          </h2>

          <p className="text-gray-700 leading-relaxed">
            {college.description}
          </p>
        </div>

        {/* Courses */}
        <div className="bg-white shadow-lg rounded-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-black mb-4">
            Courses
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-black">
                B.Tech Computer Science
              </h3>
              <p className="text-gray-600">
                Duration: 4 Years
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-black">
                B.Tech Electronics
              </h3>
              <p className="text-gray-600">
                Duration: 4 Years
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-black">
                MBA
              </h3>
              <p className="text-gray-600">
                Duration: 2 Years
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <h3 className="font-semibold text-black">
                MCA
              </h3>
              <p className="text-gray-600">
                Duration: 2 Years
              </p>
            </div>
          </div>
        </div>

        {/* Placements */}
        <div className="bg-white shadow-lg rounded-xl p-8 mb-6">
          <h2 className="text-2xl font-bold text-black mb-4">
            Placements
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-green-100 p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-green-700">
                92%
              </h3>
              <p className="text-gray-700">
                Placement Rate
              </p>
            </div>

            <div className="bg-blue-100 p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-blue-700">
                ₹9 LPA
              </h3>
              <p className="text-gray-700">
                Average Package
              </p>
            </div>

            <div className="bg-purple-100 p-4 rounded-lg text-center">
              <h3 className="text-2xl font-bold text-purple-700">
                ₹44 LPA
              </h3>
              <p className="text-gray-700">
                Highest Package
              </p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white shadow-lg rounded-xl p-8">
          <h2 className="text-2xl font-bold text-black mb-4">
            Student Reviews
          </h2>

          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <p className="font-semibold text-black">
                ⭐⭐⭐⭐⭐ Rahul Sharma
              </p>
              <p className="text-gray-700">
                Excellent campus and placement opportunities.
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <p className="font-semibold text-black">
                ⭐⭐⭐⭐ Priya Singh
              </p>
              <p className="text-gray-700">
                Good faculty and infrastructure.
              </p>
            </div>

            <div className="border rounded-lg p-4">
              <p className="font-semibold text-black">
                ⭐⭐⭐⭐⭐ Amit Kumar
              </p>
              <p className="text-gray-700">
                Great learning environment and industry exposure.
              </p>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}