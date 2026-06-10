import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "College Discovery Platform",
  description: "Discover and compare colleges",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        {children}

        <footer className="bg-gray-900 text-white text-center py-4 mt-10">
          © 2026 College Discovery Platform
        </footer>
      </body>
    </html>
  );
}