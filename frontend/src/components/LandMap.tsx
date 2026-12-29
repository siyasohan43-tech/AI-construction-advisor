
import { useEffect, useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Polygon,
  useMap,
  useMapEvents,
} from 'react-leaflet';
import L from 'leaflet';
import { area } from '@turf/area';
import { polygon } from '@turf/helpers';
import 'leaflet/dist/leaflet.css';

interface Location {
  lat: number;
  lng: number;
}

interface LandMapProps {
  onLocationSelect: (location: Location) => void;
  onAreaCalculate: (area: number, boundary: Location[]) => void;
}

// Default marker icon
const defaultIcon = L.icon({
  iconUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// Automatically move map when location changes
function MapController({ location }: { location: Location | null }) {
  const map = useMap();

  useEffect(() => {
    if (location) {
      map.flyTo([location.lat, location.lng], 17);
    }
  }, [location, map]);

  return null;
}

// Handle map clicks
function MapClickHandler({
  isDrawing,
  onLocationSelect,
  onPointAdd,
}: {
  isDrawing: boolean;
  onLocationSelect: (location: Location) => void;
  onPointAdd: (point: Location) => void;
}) {
  useMapEvents({
    click(e) {
      const clickedLocation = {
        lat: e.latlng.lat,
        lng: e.latlng.lng,
      };

      if (isDrawing) {
        onPointAdd(clickedLocation);
      } else {
        onLocationSelect(clickedLocation);
      }
    },
  });

  return null;
}

function LandMap({
  onLocationSelect,
  onAreaCalculate,
}: LandMapProps) {
  const [location, setLocation] = useState<Location | null>(null);
  const [points, setPoints] = useState<Location[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [boundaryFinished, setBoundaryFinished] = useState(false);

  const [searchText, setSearchText] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);

  // Select a location
  const handleLocationSelect = (newLocation: Location) => {
    setLocation(newLocation);
    onLocationSelect(newLocation);
  };

  // Get current GPS location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const currentLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        handleLocationSelect(currentLocation);
      },
      () => {
        alert('Unable to get your location. Please allow location access.');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
      }
    );
  };

  // Search location using OpenStreetMap Nominatim
  const searchLocation = async () => {
    if (!searchText.trim()) {
      alert('Please enter a location.');
      return;
    }

    try {
      setSearchLoading(true);

      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=in&q=${encodeURIComponent(
          searchText
        )}`
      );

      if (!response.ok) {
        throw new Error('Location search failed');
      }

      const results = await response.json();

      if (results.length === 0) {
        alert('Location not found. Try another search.');
        return;
      }

      const searchedLocation = {
        lat: Number(results[0].lat),
        lng: Number(results[0].lon),
      };

      handleLocationSelect(searchedLocation);
    } catch (error) {
      console.error(error);
      alert('Unable to search location. Please try again.');
    } finally {
      setSearchLoading(false);
    }
  };

  // Start drawing plot boundary
  const startDrawing = () => {
    setPoints([]);
    setBoundaryFinished(false);
    onAreaCalculate(0, []);
    setIsDrawing(true);
  };

  // Add boundary point
  const addBoundaryPoint = (point: Location) => {
    setPoints((previousPoints) => [...previousPoints, point]);
  };

  // Finish boundary and calculate area
  const finishBoundary = () => {
    if (points.length < 3) {
      alert('Please mark at least 3 points to create a plot boundary.');
      return;
    }

    const coordinates = points.map((point) => [
      point.lng,
      point.lat,
    ]);

    // Close the polygon
    coordinates.push(coordinates[0]);

    const landPolygon = polygon([coordinates]);
    const calculatedArea = area(landPolygon);

    // Send calculated area and original boundary coordinates
    onAreaCalculate(calculatedArea, points);

    setIsDrawing(false);
    setBoundaryFinished(true);
  };

  // Clear boundary
  const clearBoundary = () => {
    setPoints([]);
    setIsDrawing(false);
    setBoundaryFinished(false);
    onAreaCalculate(0, []);
  };

  return (
    <div style={{ width: '100%' }}>

      {/* Address Search */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '12px',
        }}
      >
        <input
          type="text"
          placeholder="Search location in Kerala..."
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') searchLocation();
          }}
          style={{
            flex: 1,
            padding: '10px',
            border: '1px solid #ccc',
            borderRadius: '5px',
          }}
        />

        <button
          onClick={searchLocation}
          disabled={searchLoading}
        >
          {searchLoading ? 'Searching...' : 'Search'}
        </button>
      </div>

      {/* Map Controls */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '12px',
        }}
      >
        <button onClick={getCurrentLocation}>
          Use My Location
        </button>

        <button onClick={startDrawing}>
          Draw Plot Boundary
        </button>

        {isDrawing && (
          <button onClick={finishBoundary}>
            Finish Boundary
          </button>
        )}

        <button onClick={clearBoundary}>
          Clear Boundary
        </button>
      </div>

      {/* Drawing Instructions */}
      {isDrawing && (
        <p style={{ color: 'blue' }}>
          Click on the map to mark the corners of your land.
          Mark at least 3 points and click Finish Boundary.
        </p>
      )}

      {boundaryFinished && (
        <p style={{ color: 'green' }}>
          Plot boundary completed successfully!
        </p>
      )}

      {/* Map */}
      <MapContainer
        center={[10.8505, 76.2711]}
        zoom={8}
        style={{
          height: '500px',
          width: '100%',
          borderRadius: '8px',
        }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController location={location} />

        <MapClickHandler
          isDrawing={isDrawing}
          onLocationSelect={handleLocationSelect}
          onPointAdd={addBoundaryPoint}
        />

        {location && (
          <Marker
            position={[location.lat, location.lng]}
            icon={defaultIcon}
          />
        )}

        {points.length >= 2 && (
          <Polygon
            positions={points.map((point) => [
              point.lat,
              point.lng,
            ])}
            pathOptions={{
              color: 'blue',
              fillColor: 'blue',
              fillOpacity: 0.2,
            }}
          />
        )}

        {points.map((point, index) => (
          <Marker
            key={index}
            position={[point.lat, point.lng]}
            icon={defaultIcon}
          />
        ))}
      </MapContainer>

    </div>
  );
}

export default LandMap;
