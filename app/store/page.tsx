"use client";

import { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";

export default function StorePage() {

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {

    const fetchProducts = () => {
      fetch("https://auramarket-api.onrender.com/api/products")
        .then(res => res.json())
        .then(data => setProducts(data));
    };

    fetchProducts();

    const interval = setInterval(fetchProducts, 2000);

    return () => clearInterval(interval);

  }, []);

  const getImage = (productId: string) => {
    if (productId === "SMX1001")
      return "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b";

    if (productId === "BP2001")
      return "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee";

    return "https://images.unsplash.com/photo-1526401485004-2aa7f3f1f0a4";
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-10 text-center">
        AuraMarket Virtual Store
      </h1>

      <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto">

        {products.map((product) => (
          <div
            key={product.productId}
            className="bg-white rounded-xl shadow p-4"
          >

            <img
              src={getImage(product.productId)}
              className="rounded-lg mb-4 h-48 w-full object-cover"
            />

            <h2 className="text-xl font-semibold">
              {product.name}
            </h2>

            <p className="text-gray-500">
              Price: {product.price}
            </p>

            <p className="text-green-600 font-bold">
              Eco Score: {product.ecoScore}
            </p>

            <button
              onClick={() => setSelectedProduct(product)}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              View QR
            </button>

          </div>
        ))}

      </div>

      {/* QR MODAL */}

      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">

          <div className="bg-white p-8 rounded-xl text-center">

            <h2 className="text-2xl font-bold mb-4">
              {selectedProduct.name}
            </h2>

            <QRCodeCanvas
              value={`https://auramarket-frontend.vercel.app/scan/${selectedProduct.productId}`}
              size={220}
            />

            <p className="mt-4 text-gray-600">
              Scan to view Digital Twin
            </p>

            <button
              onClick={() => setSelectedProduct(null)}
              className="mt-6 bg-red-500 text-white px-4 py-2 rounded"
            >
              Close
            </button>

          </div>

        </div>
      )}

    </div>
  );
}