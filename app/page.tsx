"use client";

import Link from "next/link";

export default function Home() {

  return (

    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}

      <nav className="bg-white shadow p-4 flex justify-between">

        <div className="text-xl font-bold text-blue-600">
          🌐 AuraMarket
        </div>

        <div className="space-x-6">

          <Link href="/store" className="text-gray-700 hover:text-blue-600">
            Virtual Store
          </Link>

          <a
            href="https://auramarket-auth.onrender.com/portal.php"
            className="text-gray-700 hover:text-blue-600"
          >
            Admin Portal
          </a>

        </div>

      </nav>


      {/* HERO */}

      <section className="text-center py-20">

        <h1 className="text-5xl font-bold mb-6 text-gray-800">
          Phygital Retail Platform
        </h1>

        <p className="text-xl text-gray-600 max-w-2xl mx-auto">

          AuraMarket connects physical products with their digital identity.
          Scan a QR code to explore supply chain transparency,
          sustainability metrics, and product authenticity.

        </p>

        <div className="mt-10 space-x-6">

          <Link
            href="/store"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg"
          >
            Explore Virtual Store
          </Link>

          <Link
            href="/product/SMX1001"
            className="bg-gray-800 text-white px-6 py-3 rounded-lg text-lg"
          >
            View Digital Twin
          </Link>

        </div>

      </section>


      {/* FEATURES */}

      <section className="max-w-6xl mx-auto grid grid-cols-3 gap-8 pb-20">

        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-xl font-semibold mb-3">
            Supply Chain Transparency
          </h3>

          <p className="text-gray-600">
            Track every stage of a product's journey from manufacturing
            to retail with real-time visualization.
          </p>

        </div>


        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-xl font-semibold mb-3">
            Sustainability Insights
          </h3>

          <p className="text-gray-600">
            View carbon footprint data and eco scores
            to make environmentally responsible choices.
          </p>

        </div>


        <div className="bg-white p-6 rounded-xl shadow">

          <h3 className="text-xl font-semibold mb-3">
            Product Digital Twin
          </h3>

          <p className="text-gray-600">
            Every product has a digital twin containing
            manuals, lifecycle history and analytics.
          </p>

        </div>

      </section>


      {/* SYSTEM MODULES */}

      <section className="bg-white py-20">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl font-bold mb-10">
            Platform Modules
          </h2>

          <div className="grid grid-cols-4 gap-6">

            <Link
              href="/store"
              className="bg-gray-100 p-6 rounded-lg hover:shadow"
            >
              🛒 Virtual Store
            </Link>

            <Link
              href="/product/SMX1001"
              className="bg-gray-100 p-6 rounded-lg hover:shadow"
            >
              📦 Digital Twin
            </Link>

            <Link
              href="/product/SMX1001"
              className="bg-gray-100 p-6 rounded-lg hover:shadow"
            >
              🗺 Supply Chain Map
            </Link>

            <a
              href="https://auramarket-auth.onrender.com/portal.php"
              className="bg-gray-100 p-6 rounded-lg hover:shadow"
            >
              ⚙ Admin Portal
            </a>

          </div>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="bg-gray-800 text-white text-center p-6">

        <p>
          AuraMarket Phygital Retail Platform
        </p>

        <p className="text-gray-400 text-sm">
          Digital Twins • Supply Chain Transparency • Sustainability
        </p>

      </footer>

    </div>

  );

}