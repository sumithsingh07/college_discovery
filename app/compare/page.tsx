export default function ComparePage() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-black">
        Compare Colleges
      </h1>

      <div className="bg-white rounded-xl shadow-lg p-8 overflow-x-auto">
        <table className="w-full border-collapse text-black">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-4 border border-gray-300">Feature</th>
              <th className="p-4 border border-gray-300">VIT Vellore</th>
              <th className="p-4 border border-gray-300">SRM University</th>
            </tr>
          </thead>

          <tbody>
            <tr className="bg-gray-50">
              <td className="border border-gray-300 p-4 font-semibold text-black">
                Location
              </td>
              <td className="border border-gray-300 p-4 text-black">
                Tamil Nadu
              </td>
              <td className="border border-gray-300 p-4 text-black">
                Chennai
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-4 font-semibold text-black">
                Fees
              </td>
              <td className="border border-gray-300 p-4 text-black">
                ₹2,00,000
              </td>
              <td className="border border-gray-300 p-4 text-black">
                ₹1,80,000
              </td>
            </tr>

            <tr className="bg-gray-50">
              <td className="border border-gray-300 p-4 font-semibold text-black">
                Rating
              </td>
              <td className="border border-gray-300 p-4 text-black">
                4.5 ⭐
              </td>
              <td className="border border-gray-300 p-4 text-black">
                4.3 ⭐
              </td>
            </tr>

            <tr>
              <td className="border border-gray-300 p-4 font-semibold text-black">
                Description
              </td>
              <td className="border border-gray-300 p-4 text-black">
                Top private university
              </td>
              <td className="border border-gray-300 p-4 text-black">
                Popular engineering college
              </td>
              <tr className="bg-gray-50">
              <td className="border border-gray-300 p-4 font-semibold text-black">
                Placements
                 </td>
                 <td className="border border-gray-300 p-4 text-black">
                    Average Package: ₹9 LPA
                 </td>
                 <td className="border border-gray-300 p-4 text-black">
                  Average Package: ₹8 LPA
                </td>
                </tr>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}