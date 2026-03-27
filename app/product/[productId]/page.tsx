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
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex justify-center items-center">
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-12 border border-white/50">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center animate-spin-slow">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Loading Product</h1>
              <p className="text-gray-500 mt-1">Authenticating product passport...</p>
            </div>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
      {/* Gradient Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_right,_var(--tw-gradient-stops))] from-blue-200/30 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_var(--tw-gradient-stops))] from-indigo-200/20 via-transparent to-transparent" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-24">
        
        {/* HERO HEADER */}
        <div className="text-center mb-20 lg:mb-28">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600/90 to-indigo-600/90 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 mb-8">
            <svg className="w-5 h-5 text-white mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-white font-medium text-sm tracking-wide uppercase">Verified Product Passport</span>
          </div>
          <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-gray-800 to-slate-900 bg-clip-text text-transparent mb-6 leading-tight">
            {product.name}
          </h1>
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/60 backdrop-blur-xl rounded-2xl shadow-xl border border-white/40">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-lg font-semibold text-gray-800">{product.brand}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-12 xl:gap-8 gap-8 mb-20">
          
          {/* PRODUCT ESSENTIALS */}
          <div className="lg:col-span-2 xl:col-span-4 space-y-6">
            
            {/* Category & Origin */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">Product Essentials</h3>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Category</span>
                  <p className="text-2xl font-black text-gray-900">{product.category}</p>
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Origin</span>
                  <p className="text-xl font-semibold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">{product.manufactureLocation}</p>
                </div>
              </div>
            </div>

            {/* Eco Metrics */}
            <div className="bg-gradient-to-br from-emerald-50/80 to-teal-50/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-emerald-200/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-1">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                Sustainability
              </h3>
              
              <div className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-semibold text-gray-600">
                    <span>Carbon Footprint</span>
                    <span className="text-gray-400">{product.carbonFootprint}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-orange-400 to-red-500 h-3 rounded-full" style={{width: '65%'}} />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-semibold text-gray-600">
                    <span>Eco Score</span>
                    <span className="text-emerald-600 font-black">{product.ecoScore}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div className="bg-gradient-to-r from-emerald-400 to-teal-500 h-3 rounded-full" style={{width: '92%'}} />
                  </div>
                </div>
              </div>
            </div>

            {/* Price & Manual */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-1">
              <div className="space-y-6">
                <div className="space-y-3">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Price</span>
                  <p className="text-4xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">{product.price}</p>
                </div>
                
                <a
                  href={product.manualLink}
                  target="_blank"
                  className="group w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-gray-900 to-slate-900 text-white font-semibold rounded-2xl shadow-2xl hover:shadow-3xl hover:-translate-y-1 transition-all duration-300 hover:from-gray-800 hover:to-slate-800 border border-transparent hover:border-white/20"
                >
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  View Product Manual
                </a>
              </div>
            </div>
          </div>

          {/* DIGITAL PRODUCT PASSPORT */}
          {passport && (
            <div className="lg:col-span-2 xl:col-span-8 space-y-6">
              <div className="bg-gradient-to-br from-indigo-50/90 to-purple-50/90 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-indigo-200/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-3xl font-black bg-gradient-to-r from-indigo-900 to-purple-900 bg-clip-text text-transparent">🌍 Digital Product Passport</h2>
                    <p className="text-gray-600 mt-1">Complete lifecycle transparency</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { label: "Material Composition", value: passport.materialComposition, icon: "🧬" },
                    { label: "Recyclability", value: passport.recyclability, icon: "♻️" },
                    { label: "Repairability", value: passport.repairabilityScore, icon: "🔧" },
                    { label: "Warranty", value: passport.warrantyPeriod, icon: "🛡️" },
                    { label: "Energy Use", value: passport.energyConsumption, icon: "⚡" },
                    { label: "Carbon Footprint", value: passport.carbonFootprint, icon: "🌱" },
                    { label: "Manufacturer Cert", value: passport.manufacturerCertificate, icon: "📜" },
                    { label: "Compliance", value: passport.complianceCertificates, icon: "✅" }
                  ].map((item, index) => (
                    <div key={index} className="group p-6 bg-white/50 rounded-2xl border border-white/60 hover:bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-2 hover:border-indigo-300">
                      <div className="flex items-start gap-3 mb-3">
                        <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                        <h4 className="font-semibold text-gray-900 text-sm uppercase tracking-wide">{item.label}</h4>
                      </div>
                      <p className="text-lg font-bold text-gray-900 leading-tight">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SUPPLY CHAIN VISUALIZATIONS */}
        <div className="space-y-12 lg:space-y-20">
          
          {/* Supply Chain Journey */}
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
              <div>
                <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-slate-900 bg-clip-text text-transparent mb-2">Supply Chain Journey</h2>
                <p className="text-xl text-gray-600 font-semibold">Complete transparency from source to shelf</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-indigo-600" />
              <div className="space-y-8">
                {journey.map((stage, index) => (
                  <div key={index} className="relative flex items-start gap-6 group hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-indigo-50/50 p-6 rounded-3xl transition-all duration-500 hover:shadow-xl hover:-translate-x-2">
                    <div className="flex flex-col items-center w-16 flex-shrink-0 -mt-2">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500/80 to-indigo-600/80 rounded-2xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-all duration-300 border-4 border-white/50 group-hover:border-blue-200">
                        <span className="text-xl font-bold text-white drop-shadow-lg">{index + 1}</span>
                      </div>
                      {index < journey.length - 1 && (
                        <div className="w-0.5 h-20 bg-gradient-to-b from-blue-400 to-transparent mt-3" />
                      )}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-2xl font-black text-gray-900 group-hover:text-blue-600 transition-colors duration-300 pr-4">
                          {stage.stageName}
                        </h4>
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg" />
                      </div>
                      <p className="text-lg font-semibold text-emerald-700 bg-emerald-100/60 px-4 py-2 rounded-2xl inline-block mb-3 shadow-md">
                        {stage.location}
                      </p>
                      <p className="text-sm font-mono text-gray-500 bg-gray-100/80 px-4 py-2 rounded-xl inline-block">
                        {new Date(stage.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CARBON FOOTPRINT TRACKING */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-red-50/90 to-orange-50/90 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-red-200/50 hover:shadow-3xl transition-all duration-500">
              <div className="flex items-center gap-4 mb-10">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-3xl font-black bg-gradient-to-r from-gray-900 via-red-900 to-orange-900 bg-clip-text text-transparent">Carbon Routes</h2>
                  <p className="text-lg text-gray-600 mt-1">Route-by-route emissions breakdown</p>
                </div>
              </div>

              <div className="space-y-6">
                {carbonRoutes.map((route, index) => (
                  <div key={index} className="group relative p-6 bg-white/60 rounded-2xl border border-white/70 hover:bg-white hover:shadow-2xl hover:border-red-200/80 transition-all duration-400 hover:-translate-y-1 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/5 to-orange-500/5 group-hover:opacity-100 opacity-0 transition-all duration-500" />
                    <div className="relative flex items-start justify-between mb-4">
                      <div>
                        <p className="text-xl font-black text-gray-900 group-hover:text-red-600 transition-colors">
                          {route.fromLocation} <span className="text-gray-400 font-normal">→</span> {route.toLocation}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">{route.transportType}</p>
                      </div>
                      <div className="w-4 h-4 bg-red-400 rounded-full shadow-lg ring-4 ring-red-100/50 group-hover:scale-110 transition-all duration-300" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200/50">
                      <div>
                        <span className="text-xs text-gray-500 block">Distance</span>
                        <span className="text-lg font-bold text-gray-900">{route.distanceKm} km</span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs text-gray-500 block">CO₂ Emissions</span>
                        <span className="text-2xl font-black bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                          {route.co2Emission} kg
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* VISUALIZATION CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:col-span-1">
              <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-1 h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  🌍 Global Supply Chain Map
                </h3>
                <div className="h-80 rounded-2xl overflow-hidden border-4 border-white/50 shadow-2xl">
                  <SupplyChainMap journey={journey} />
                </div>
              </div>

              <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 hover:shadow-3xl transition-all duration-500 hover:-translate-y-1 h-full">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  🌐 3D Globe View
                </h3>
                <div className="h-80 rounded-2xl overflow-hidden border-4 border-white/50 shadow-2xl">
                  <SupplyChainGlobe journey={journey} />
                </div>
              </div>
            </div>
          </div>

          {/* SCAN ANALYTICS */}
          <div className="bg-gradient-to-br from-purple-50/90 to-indigo-50/90 backdrop-blur-xl rounded-3xl p-12 shadow-2xl border border-purple-200/50 hover:shadow-3xl transition-all duration-500">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <h2 className="text-4xl font-black bg-gradient-to-r from-gray-900 to-slate-900 bg-clip-text text-transparent mb-2">Scan Analytics</h2>
                <p className="text-xl text-gray-600 font-semibold">Real-time verification tracking</p>
              </div>
            </div>
            
            <div className="h-96 rounded-3xl overflow-hidden border-4 border-white/50 shadow-2xl bg-white/50">
              <ScanAnalytics scans={scans} />
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 2s linear infinite;
        }
      `}</style>
    </div>
  );
}
