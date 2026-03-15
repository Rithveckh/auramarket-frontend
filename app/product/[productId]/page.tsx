"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import dynamic from "next/dynamic";

const SupplyChainMap = dynamic(
  () => import("@/components/SupplyChainMap"),
  { ssr: false }
);

const ScanAnalytics = dynamic(
  () => import("@/components/ScanAnalytics"),
  { ssr: false }
);

const SupplyChainGlobe = dynamic(
  () => import("@/components/SupplyChainGlobe"),
  { ssr: false }
);

export default function ProductPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState<any>(null);
  const [journey, setJourney] = useState<any[]>([]);
  const [scans, setScans] = useState<any[]>([]);
  const [scanLogged, setScanLogged] = useState(false);
  const [passport, setPassport] = useState<any>(null);
  const [carbonRoutes,setCarbonRoutes]=useState<any[]>([])

  useEffect(() => {
    if (!productId) return;

    const fetchProduct = () => {
      fetch(`https://auramarket-api.onrender.com/api/products/${productId}`)
        .then(res => res.json())
        .then(data => setProduct(data));

      fetch(`https://auramarket-api.onrender.com/api/carbon/${productId}`)
        .then(res => res.json())
        .then(data => setCarbonRoutes(data));

      fetch(`https://auramarket-api.onrender.com/api/passport/${productId}`)
        .then(async res => {

          if (!res.ok) return null;

          const text = await res.text();

          if (!text) return null;

          return JSON.parse(text);

        })
        .then(data => {

          if (data) setPassport(data);

        })
        .catch(err => console.log("Passport not available"));
    };

    fetchProduct();

    fetch(`https://auramarket-api.onrender.com/api/supplychain/${productId}`)
      .then(res => res.json())
      .then(data => setJourney(data));


    if (!scanLogged) {
      fetch("https://auramarket-api.onrender.com/api/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: productId,
          userId: "WEB_USER",
          scanLocation: "Unknown",
          deviceType: "Web",
          ipAddress: "Auto",
          scanTime: new Date().toISOString()
        })
      });

      setScanLogged(true);
    }

    const interval = setInterval(() => {
      fetchProduct();

      fetch(`https://auramarket-api.onrender.com/api/scan/${productId}`)
        .then(res => res.json())
        .then(data => setScans(data));

    }, 3000);

    return () => clearInterval(interval);

  }, [productId]);

  if (!product)
    return (
      <div className="flex justify-center items-center h-screen text-xl">
        Loading product...
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-5xl mx-auto">

        {/* PRODUCT HEADER */}
        <div className="bg-white shadow rounded-xl p-6 mb-8">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-gray-500">{product.brand}</p>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="grid grid-cols-2 gap-6 mb-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">Category</h3>
            <p>{product.category}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">Manufactured In</h3>
            <p>{product.manufactureLocation}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">Carbon Footprint</h3>
            <p>{product.carbonFootprint}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">Eco Score</h3>
            <p className="text-green-600 font-bold">{product.ecoScore}</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-semibold text-lg mb-2">Price</h3>
            <p className="text-blue-600 font-bold">{product.price}</p>
          </div>

        </div>

        {/* MANUAL */}
        <div className="bg-white p-6 rounded-xl shadow mb-10">
          <h3 className="font-semibold text-lg mb-2">Product Manual</h3>

          <a
            href={product.manualLink}
            target="_blank"
            className="text-blue-600 underline"
          >
            Open Manual
          </a>
        </div>


        {/* DIGITAL PRODUCT PASSPORT */}

        {passport && (

        <div className="bg-white p-6 rounded-xl shadow mb-10">

        <h2 className="text-2xl font-bold mb-6">
        🌍 Digital Product Passport
        </h2>

        <div className="grid grid-cols-2 gap-6">

        <div>
        <h3 className="font-semibold text-gray-600">Material Composition</h3>
        <p>{passport.materialComposition}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Recyclability</h3>
        <p>{passport.recyclability}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Repairability Score</h3>
        <p>{passport.repairabilityScore}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Warranty</h3>
        <p>{passport.warrantyPeriod}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Energy Consumption</h3>
        <p>{passport.energyConsumption}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Carbon Footprint</h3>
        <p>{passport.carbonFootprint}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Manufacturer Certificate</h3>
        <p>{passport.manufacturerCertificate}</p>
        </div>

        <div>
        <h3 className="font-semibold text-gray-600">Compliance Certificates</h3>
        <p>{passport.complianceCertificates}</p>
        </div>

        </div>

        </div>

        )}


        {/* SUPPLY CHAIN */}
        <div className="bg-white p-6 rounded-xl shadow">

          <h2 className="text-2xl font-bold mb-6">
            Supply Chain Journey
          </h2>

          <div className="space-y-6">

            {journey.map((stage, index) => (
              <div
                key={index}
                className="border-l-4 border-blue-500 pl-4"
              >
                <h4 className="font-semibold">
                  {stage.stageName}
                </h4>

                <p className="text-gray-600">
                  {stage.location}
                </p>

                <p className="text-sm text-gray-400">
                  {stage.timestamp}
                </p>
              </div>
            ))}

          </div>

          <div className="bg-white p-6 rounded-xl shadow mt-8">

            <h2 className="text-2xl font-bold mb-6">
            Carbon Footprint Tracking
            </h2>

            {carbonRoutes.map((route,index)=>(

            <div key={index} className="border-b py-3">

            <p className="font-semibold">

            {route.fromLocation} → {route.toLocation}

            </p>

            <p>

            Transport: {route.transportType}

            </p>

            <p>

            Distance: {route.distanceKm} km

            </p>

            <p className="text-red-500 font-bold">

            CO₂: {route.co2Emission} kg

            </p>

            </div>

            ))}

            </div>

          <div className="bg-white p-6 rounded-xl shadow mt-8">
            <h2 className="text-2xl font-bold mb-6">
              Global Supply Chain Map
            </h2>

            <SupplyChainMap journey={journey} />
          </div>

          <div className="bg-white p-6 rounded-xl shadow mt-8">
            <h2 className="text-2xl font-bold mb-6">
              3D Global Supply Chain Globe
            </h2>

            <SupplyChainGlobe journey={journey} />
          </div>

          <div className="bg-white p-6 rounded-xl shadow mt-8">
            <h2 className="text-2xl font-bold mb-6">
              Scan Analytics
            </h2>

            <ScanAnalytics scans={scans} />
          </div>

        </div>

      </div>
    </div>
  );
}