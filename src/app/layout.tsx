import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MobileMart",
  description: "Best Deals on Smartphones & Accessories",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {/* Header */}
        <header className="p-6 bg-gradient-to-r from-blue-900 to-blue-600 text-white flex justify-between items-center shadow-lg">
          <h1 className="text-2xl font-bold">📱 MobileMart</h1>
          <nav className="space-x-6 font-medium">
            <a href="/" className="hover:text-yellow-300">Home</a>
            <a href="/about" className="hover:text-yellow-300">About</a>
            <a href="/contact" className="hover:text-yellow-300">Contact</a>
          </nav>
        </header>

        {/* Main */}
        <main className="p-8">{children}</main>

        {/* Footer */}
        <footer className="p-4 bg-blue-900 text-center text-white mt-8">
          © 2025 MobileMart | Your Trusted Mobile Store
        </footer>
      </body>
    </html>
  );
}
