import { useState, useCallback } from 'react';

// Haversine formula to calculate distance in meters between two lat/lng points
export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371e3; // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
            Math.cos(φ1) * Math.cos(φ2) *
            Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c; // in meters
};

export default function useGeolocation() {
  const [coords, setCoords] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [distance, setDistance] = useState(null);
  const [isVerified, setIsVerified] = useState(false);

  const getPosition = useCallback((targetLat, targetLng) => {
    if (!navigator.geolocation) {
      setError('Browser Anda tidak mendukung lokasi.');
      return Promise.reject('Geolocation unsupported');
    }

    setLoading(true);
    setError(null);

    return new Promise((resolve, reject) => {
      // First try with high accuracy
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const userCoords = { lat: latitude, lng: longitude };
          setCoords(userCoords);
          
          if (targetLat !== undefined && targetLng !== undefined) {
            const dist = calculateDistance(latitude, longitude, targetLat, targetLng);
            setDistance(dist);
            setIsVerified(dist <= 150); // Verified check-in if within 150 meters
          }
          
          setLoading(false);
          resolve(userCoords);
        },
        (highAccuracyErr) => {
          console.warn('High accuracy location failed, falling back to low accuracy:', highAccuracyErr);
          
          // Fallback to low accuracy
          navigator.geolocation.getCurrentPosition(
            (fallbackPosition) => {
              const { latitude, longitude } = fallbackPosition.coords;
              const userCoords = { lat: latitude, lng: longitude };
              setCoords(userCoords);
              
              if (targetLat !== undefined && targetLng !== undefined) {
                const dist = calculateDistance(latitude, longitude, targetLat, targetLng);
                setDistance(dist);
                setIsVerified(dist <= 150);
              }
              
              setLoading(false);
              resolve(userCoords);
            },
            (fallbackErr) => {
              console.error('Low accuracy location failed as well:', fallbackErr);
              setError('Gagal mendeteksi lokasi. Pastikan izin lokasi aktif.');
              setLoading(false);
              reject(fallbackErr);
            },
            { enableHighAccuracy: false, timeout: 10000 }
          );
        },
        { enableHighAccuracy: true, timeout: 6000 }
      );
    });
  }, []);

  return {
    coords,
    loading,
    error,
    distance,
    isVerified,
    getPosition,
    setError,
    setIsVerified,
    setDistance
  };
}
