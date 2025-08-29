"use client";

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { AlertTriangle } from 'lucide-react';
import { useEffect, useState } from 'react';

const stations = [
  { id: 1, lat: 26.8467, lng: 80.9462, name: 'SafeFuel E10 Lucknow' },
  { id: 2, lat: 26.8567, lng: 80.9562, name: 'Classic Gas E10 Gomti Nagar' },
  { id: 3, lat: 26.8367, lng: 80.9362, name: 'Reliable E10 Station Aminabad' },
];

export default function FuelMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [position, setPosition] = useState({ lat: 26.8467, lng: 80.9462 }); // Default to Lucknow

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition({
            lat: pos.coords.latitude,
            lng: pos.coords.longitude,
          });
        },
        () => {
          // Handle location permission denial or error, keep default
          console.log("Could not get user location, defaulting to Lucknow.");
        }
      );
    }
  }, []);

  if (!apiKey) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-muted">
        <AlertTriangle className="h-12 w-12 text-destructive" />
        <h2 className="mt-4 text-xl font-semibold">Google Maps API Key Missing</h2>
        <p className="mt-2 text-center text-muted-foreground max-w-md">
          Please provide a Google Maps API key in your environment variables as{' '}
          <code className="font-mono bg-secondary px-1 py-0.5 rounded">NEXT_PUBLIC_GOOGLE_MAPS_API_KEY</code> to display the map.
        </p>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey}>
      <Map
        center={position}
        defaultZoom={12}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId="fuelguard_map_dark"
        mapTypeId='roadmap'
        style={{width: '100%', height: '100%'}}
      >
        {stations.map(station => (
          <Marker key={station.id} position={{ lat: station.lat, lng: station.lng }} title={station.name} />
        ))}
      </Map>
    </APIProvider>
  );
}
