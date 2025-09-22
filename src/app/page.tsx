import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12 text-center">
      {/* Hero */}
      <div className="space-y-4">
        <h2 className="text-5xl font-extrabold text-blue-900">
          Welcome to MobileMart
        </h2>
        <p className="text-lg text-gray-600">
          Find the latest smartphones and accessories at unbeatable prices.
        </p>
      </div>

      {/* Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Mobile Phones"
          width={700}
          height={400}
          className="rounded-2xl shadow-lg border-4 border-blue-700"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-3 gap-6 mt-8">
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-900">Latest Models</h3>
          <p className="mt-2 text-gray-700">Newest releases from top brands.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-900">Best Prices</h3>
          <p className="mt-2 text-gray-700">Affordable deals and discounts.</p>
        </div>
        <div className="bg-blue-100 p-6 rounded-xl shadow">
          <h3 className="text-xl font-semibold text-blue-900">Accessories</h3>
          <p className="mt-2 text-gray-700">Covers, chargers, and more.</p>
        </div>
      </div>
    </section>
  );
}
