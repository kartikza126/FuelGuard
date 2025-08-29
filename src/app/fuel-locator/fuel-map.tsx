"use client";

import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import { AlertTriangle } from 'lucide-react';

const stations = [
  { id: 1, lat: 34.0522, lng: -118.2437, name: 'SafeFuel E10 Downtown' },
  { id: 2, lat: 34.0622, lng: -118.2537, name: 'Classic Gas E10' },
  { id: 3, lat: 34.0422, lng: -118.2337, name: 'Reliable E10 Station' },
];

export default function FuelMap() {
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const position = { lat: 34.0522, lng: -118.2437 };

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
        defaultCenter={position}
        defaultZoom={12}
        gestureHandling={'greedy'}
        disableDefaultUI={true}
        mapId="fuelguard_map"
      >
        {stations.map(station => (
          <Marker key={station.id} position={{ lat: station.lat, lng: station.lng }} title={station.name} />
        ))}
      </Map>
    </APIProvider>
  );
}
