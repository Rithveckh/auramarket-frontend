"use client";

import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function SupplyChainMap({ journey }: any) {

  const [coords, setCoords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Predefined coordinates
  const locationCoords: any = {

    Taiwan: { lat: 23.6978, lng: 120.9605 },
    Singapore: { lat: 1.3521, lng: 103.8198 },
    Chennai: { lat: 13.0827, lng: 80.2707 },
    Coimbatore: { lat: 11.0168, lng: 76.9558 },
    India: { lat: 20.5937, lng: 78.9629 }

  };

  useEffect(() => {

    if (!journey || journey.length === 0) return;

    const mapped: any[] = [];

    journey.forEach((stage: any) => {

      const location = stage.location;

      if (locationCoords[location]) {

        mapped.push({
          lat: locationCoords[location].lat,
          lng: locationCoords[location].lng,
          stageName: stage.stageName,
          location: stage.location
        });

      }

    });

    setCoords(mapped);
    setLoading(false);

  }, [journey]);

  if (loading)
    return <p>Loading Map...</p>;

  if (coords.length === 0)
    return <p>No map data available</p>;

  return (

    <MapContainer
      center={[coords[0].lat, coords[0].lng]}
      zoom={3}
      style={{ height: "400px", width: "100%" }}
    >

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {coords.map((c, i) => (

        <Marker key={i} position={[c.lat, c.lng]}>

          <Popup>
            {c.stageName} — {c.location}
          </Popup>

        </Marker>

      ))}

      <Polyline
        positions={coords.map(c => [c.lat, c.lng])}
        color="blue"
      />

    </MapContainer>

  );

}
