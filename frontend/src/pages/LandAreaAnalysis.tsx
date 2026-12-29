
import { useState } from 'react';
import LandMap from '../components/LandMap';

interface Location {
  lat: number;
  lng: number;
}

interface AreaResult {
  area_sqm: number;
  area_sqft: number;
  area_cents: number;
}

function LandAreaAnalysis() {
  const [location, setLocation] = useState<Location | null>(null);
  const [boundary, setBoundary] = useState<Location[]>([]);
  const [landArea, setLandArea] = useState<number>(0);
  const [areaResult, setAreaResult] = useState<AreaResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [analysisId, setAnalysisId] = useState<number | null>(null);

  // Receive area and boundary from the map
  const handleAreaCalculate = async (
    area: number,
    boundaryPoints: Location[]
  ) => {
    setLandArea(area);
    setBoundary(boundaryPoints);
    setAreaResult(null);
    setError('');
    setSaveMessage('');
    setAnalysisId(null);

    if (area <= 0) return;

    try {
      setLoading(true);

      const response = await fetch(
        'http://127.0.0.1:8000/land/calculate-area',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            area_sqm: area,
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to calculate land area');
      }

      const result = await response.json();
      setAreaResult(result.data);
    } catch (err) {
      setError('Unable to connect to the backend. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Save land analysis in PostgreSQL
  const saveLandAnalysis = async () => {
    if (!location) {
      setError('Please select your land location first.');
      return;
    }

    if (boundary.length < 3 || landArea <= 0) {
      setError('Please draw and finish your land boundary first.');
      return;
    }

    try {
      setSaving(true);
      setError('');
      setSaveMessage('');

      const response = await fetch(
        'http://127.0.0.1:8000/land/save-analysis',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            project_id: 2,
            latitude: location.lat,
            longitude: location.lng,
            area_sqm: landArea,
            boundary: boundary,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.detail || 'Failed to save land analysis'
        );
      }

      setAnalysisId(result.data.id);
      setSaveMessage('Land analysis saved successfully!');
    } catch (err) {
      console.error(err);
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to save land analysis.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Land Area Analysis</h1>

      <p>
        Select your land location using GPS, address search,
        or by clicking on the map.
      </p>

      <LandMap
        onLocationSelect={setLocation}
        onAreaCalculate={handleAreaCalculate}
      />

      {/* Selected Location */}
      {location && (
        <div style={{ marginTop: '20px' }}>
          <h3>Selected Location</h3>

          <p>Latitude: {location.lat.toFixed(6)}</p>
          <p>Longitude: {location.lng.toFixed(6)}</p>
        </div>
      )}

      {/* Calculated Area */}
      {landArea > 0 && (
        <div style={{ marginTop: '20px' }}>
          <h3>Land Area Details</h3>

          {loading && <p>Calculating area...</p>}

          {error && <p style={{ color: 'red' }}>{error}</p>}

          {areaResult && (
            <>
              <p>
                Area: {areaResult.area_sqm} square metres
              </p>

              <p>
                Area: {areaResult.area_sqft} square feet
              </p>

              <p>
                Area: {areaResult.area_cents} cents
              </p>

              <button
                onClick={saveLandAnalysis}
                disabled={saving || loading}
              >
                {saving ? 'Saving...' : 'Save Land Analysis'}
              </button>
            </>
          )}

          {saveMessage && (
            <p style={{ color: 'green' }}>{saveMessage}</p>
          )}

          {analysisId !== null && (
            <p>Saved Analysis ID: {analysisId}</p>
          )}
        </div>
      )}

      {error && landArea <= 0 && (
        <p style={{ color: 'red' }}>{error}</p>
      )}
    </div>
  );
}

export default LandAreaAnalysis;
