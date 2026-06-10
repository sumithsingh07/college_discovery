import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <h1 className="text-2xl font-bold cursor-pointer">
            College Discovery
          </h1>
        </Link>

        <div className="flex gap-6">
          <Link href="/" className="hover:text-gray-200">
            Home
          </Link>

          <Link href="/compare" className="hover:text-gray-200">
            Compare
          </Link>
          <Link href="/favorites" className="hover:text-gray-200">
             Favorites
          </Link>
        <Link href="/predictor">
        <button className="bg-purple-600 px-4 py-2 rounded text-white">
             Predictor
        </button>
        </Link> 
        <Link href="/discussions">
        <button className="bg-orange-600 text-white px-4 py-2 rounded">
          Discussions
         </button>
        </Link> 
        <Link href="/favorites">
        <button className="bg-pink-600 text-white px-4 py-2 rounded">
             Favorites
        </button>
        </Link>

        </div>
      </div>
    </nav>
  );
}