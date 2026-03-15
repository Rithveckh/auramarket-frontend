"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function ScanPage() {

  const { productId } = useParams();

  const [product,setProduct] = useState<any>(null);

  useEffect(()=>{

    fetch(`https://auramarket-api.onrender.com/api/products/${productId}`)
    .then(res=>res.json())
    .then(data=>setProduct(data))

  },[productId])


  if(!product)
  return(
    <div className="flex justify-center items-center h-screen text-xl">
      Loading product...
    </div>
  )

  return(

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white shadow-xl rounded-xl p-10 max-w-xl text-center">

        <h1 className="text-3xl font-bold mb-4">
          {product.name}
        </h1>

        <p className="text-gray-600 mb-6">
          {product.brand}
        </p>

        <div className="grid grid-cols-2 gap-6 mb-8">

          <div>
            <h4 className="font-semibold">Category</h4>
            <p>{product.category}</p>
          </div>

          <div>
            <h4 className="font-semibold">Eco Score</h4>
            <p className="text-green-600 font-bold">
              {product.ecoScore}
            </p>
          </div>

        </div>

        <p className="text-gray-500 mb-8">

          This product has a verified digital identity.
          Explore its supply chain, sustainability data,
          and authenticity record.

        </p>

        <Link
          href={`/product/${productId}`}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg text-lg"
        >
          View Digital Twin
        </Link>

      </div>

    </div>

  )

}