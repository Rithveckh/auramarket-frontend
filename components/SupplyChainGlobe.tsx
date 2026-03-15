"use client";

import { useEffect, useRef } from "react";
import Globe from "globe.gl";

export default function SupplyChainGlobe({ journey }: any) {

  const globeRef = useRef<any>(null);

  const locationCoords:any = {

    Taiwan: { lat: 23.6978, lng: 120.9605 },
    Singapore: { lat: 1.3521, lng: 103.8198 },
    Chennai: { lat: 13.0827, lng: 80.2707 },
    Coimbatore: { lat: 11.0168, lng: 76.9558 },
    India: { lat: 20.5937, lng: 78.9629 }

  };

  useEffect(() => {

    if (!journey || journey.length === 0) return;

    const coords:any[] = [];

    journey.forEach((stage:any) => {

      const loc = stage.location;

      if (locationCoords[loc]) {

        coords.push({
          lat: locationCoords[loc].lat,
          lng: locationCoords[loc].lng,
          label: stage.stageName + " — " + stage.location
        });

      }

    });

    if (coords.length < 2) return;

    const routes:any[] = [];

    for (let i = 0; i < coords.length - 1; i++) {

      routes.push({
        startLat: coords[i].lat,
        startLng: coords[i].lng,
        endLat: coords[i + 1].lat,
        endLng: coords[i + 1].lng
      });

    }

    const globe =  new Globe(globeRef.current)

      .width(globeRef.current.clientWidth)
      .height(500)

      .globeImageUrl(
        "//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
      )

      .backgroundColor("#0b1e3d")

      // POINT MARKERS
      .pointsData(coords)
      .pointLat((d:any) => d.lat)
      .pointLng((d:any) => d.lng)
      .pointAltitude(0.02)
      .pointColor(() => "orange")
      .pointRadius(0.4)

      // PULSING RINGS
      .ringsData(coords)
      .ringLat((d:any) => d.lat)
      .ringLng((d:any) => d.lng)
      .ringColor(() => "rgba(17, 229, 28, 0.81)")
      .ringMaxRadius(3)
      .ringPropagationSpeed(1)
      .ringRepeatPeriod(1500)

      // SUPPLY CHAIN ROUTES
      .arcsData(routes)
      .arcStartLat((d:any) => d.startLat)
      .arcStartLng((d:any) => d.startLng)
      .arcEndLat((d:any) => d.endLat)
      .arcEndLng((d:any) => d.endLng)
      .arcColor(() => ["#00ffff", "#ff00ff"])
      .arcAltitude(0.25)
      .arcStroke(1.5)
      .arcDashLength(0.4)
      .arcDashGap(2)
      .arcDashAnimateTime(2000);

    globe.pointOfView(
      { lat: coords[0].lat, lng: coords[0].lng, altitude: 1.5 },
      2000
    );

  }, [journey]);

  return (

    <div
      ref={globeRef}
      style={{
        width: "100%",
        height: "500px",
        borderRadius: "12px",
        overflow: "hidden"
      }}
    />

  );

}