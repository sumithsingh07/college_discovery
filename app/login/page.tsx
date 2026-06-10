export default function LoginPage() {
  return (
    <main className="p-8">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold text-black mb-4">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 mb-3 text-black"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-3 text-black"
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Login
        </button>
      </div>
    </main>
  );
}