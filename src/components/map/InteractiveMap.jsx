import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation } from 'lucide-react';

export default function InteractiveMap({
  warkops,
  selectedWarkop,
  onSelectWarkop,
  onMapClick,
  setUserLocation,
  isAdminMode,
  newWarkopCoords
}) {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const userLocationMarkerRef = useRef(null);
  const adminTempMarkerRef = useRef(null);
  const [locating, setLocating] = useState(false);

  // Keep a ref to the latest warkops to prevent stale closures in leaflet event listeners
  const latestWarkopsRef = useRef(warkops);
  useEffect(() => {
    latestWarkopsRef.current = warkops;
  }, [warkops]);

  // Initialize Map
  useEffect(() => {
    if (mapRef.current) return;

    const defaultCenter = [5.5582, 95.3283];
    const defaultZoom = 14;

    const map = L.map(mapContainerRef.current, {
      center: defaultCenter,
      zoom: defaultZoom,
      zoomControl: false,
      attributionControl: false, // Hides the Leaflet attribution and Ukraine flag completely
      maxBounds: [
        [5.45, 95.20],
        [5.65, 95.45]
      ],
      minZoom: 12
    });

    // Use standard, highly colorful and traditional OpenStreetMap - Ceria dan Berwarna layaknya peta biasa
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);

    L.control.zoom({
      position: 'bottomright'
    }).addTo(map);

    mapRef.current = map;

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  // Set up Map click listener
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    const handleMapClickInternal = (e) => {
      if (isAdminMode) {
        onMapClick(e.latlng);
      } else {
        onSelectWarkop(null);
      }
    };

    map.on('click', handleMapClickInternal);

    return () => {
      map.off('click', handleMapClickInternal);
    };
  }, [isAdminMode, onMapClick, onSelectWarkop]);

  // Invalidate Map size on size alterations (detail sheet slide-ups)
  useEffect(() => {
    if (!mapRef.current) return;
    const timer = setTimeout(() => {
      mapRef.current.invalidateSize();
    }, 450); // wait for 400ms CSS transitions to finish
    return () => clearTimeout(timer);
  }, [selectedWarkop]);

  // Manage Temporary Admin Marker
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    if (adminTempMarkerRef.current) {
      map.removeLayer(adminTempMarkerRef.current);
      adminTempMarkerRef.current = null;
    }

    if (newWarkopCoords && isAdminMode) {
      const tempIcon = L.divIcon({
        html: '<div class="admin-temp-marker"></div>',
        className: 'custom-div-icon',
        iconSize: [16, 16],
        iconAnchor: [8, 8]
      });

      adminTempMarkerRef.current = L.marker([newWarkopCoords.lat, newWarkopCoords.lng], { icon: tempIcon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: var(--font-body); font-size: 0.75rem; color: #1e293b; padding: 4px; font-weight: 600;">
            Titik Warkop Baru
          </div>
        `);
      
      map.setView([newWarkopCoords.lat, newWarkopCoords.lng], map.getZoom(), { animate: true });
    }
  }, [newWarkopCoords, isAdminMode]);

  // Update Markers when Warkop list or filters change
  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;
    const currentMarkerIds = new Set(warkops.map(w => w.id));

    // Remove deleted warkops
    Object.keys(markersRef.current).forEach(id => {
      if (!currentMarkerIds.has(id)) {
        map.removeLayer(markersRef.current[id]);
        delete markersRef.current[id];
      }
    });

    // Add or update markers
    warkops.forEach(warkop => {
      const isSelected = selectedWarkop && selectedWarkop.id === warkop.id;
      const markerId = warkop.id;

      const activeClass = isSelected ? 'active' : '';

      const customIcon = L.divIcon({
        html: `
          <div class="custom-map-marker">
            <div class="marker-pin ${activeClass}"></div>
            <div class="marker-icon-wrapper" style="color: ${isSelected ? '#ffffff' : 'var(--accent)'}">
              ☕
            </div>
          </div>
        `,
        className: 'custom-div-icon',
        iconSize: [44, 44],
        iconAnchor: [22, 44],
        popupAnchor: [0, -40]
      });

      if (markersRef.current[markerId]) {
        markersRef.current[markerId].setIcon(customIcon);
      } else {
        const marker = L.marker([warkop.latitude, warkop.longitude], { icon: customIcon })
          .addTo(map)
          .on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            // Fix stale closure
            const latestWarkops = latestWarkopsRef.current;
            const updatedWarkop = latestWarkops.find(w => w.id === warkop.id);
            onSelectWarkop(updatedWarkop || warkop);
          });

        marker.bindTooltip(`
          <div style="font-weight: 700; font-family: var(--font-heading); font-size: 0.8rem; color: #1e293b;">
            ${warkop.name}
          </div>
          <div style="font-size: 0.7rem; color: #64748b; display:flex; align-items:center; gap: 3px; margin-top:2px;">
            ☕ Sanger Meter: <strong>${warkop.sangerRating > 0 ? warkop.sangerRating.toFixed(1) : '-'}</strong>
          </div>
        `, {
          direction: 'top',
          offset: [0, -35],
          opacity: 0.95,
          style: {
            backgroundColor: '#ffffff',
            border: '1px solid #e2e8f0',
            borderRadius: '8px',
            padding: '4px 8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }
        });

        markersRef.current[markerId] = marker;
      }
    });
  }, [warkops, selectedWarkop, onSelectWarkop]);

  // Centering on selection
  useEffect(() => {
    if (!mapRef.current || !selectedWarkop) return;
    
    mapRef.current.setView(
      [selectedWarkop.latitude, selectedWarkop.longitude],
      16,
      { animate: true, duration: 1 }
    );
  }, [selectedWarkop]);

  // GPS User locator
  const locateUser = () => {
    if (!navigator.geolocation) {
      alert('Browser Anda tidak mendukung lokasi.');
      return;
    }

    setLocating(true);
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        if (mapRef.current) {
          mapRef.current.setView([latitude, longitude], 15, { animate: true });
          
          if (userLocationMarkerRef.current) {
            mapRef.current.removeLayer(userLocationMarkerRef.current);
          }

          const geolocIcon = L.divIcon({
            html: '<div class="user-location-marker"></div>',
            className: 'custom-div-icon',
            iconSize: [16, 16],
            iconAnchor: [8, 8]
          });

          userLocationMarkerRef.current = L.marker([latitude, longitude], { icon: geolocIcon })
            .addTo(mapRef.current)
            .bindPopup(`
              <div style="font-family: var(--font-body); font-size: 0.8rem; color: #1e293b; padding: 4px; font-weight: 600;">
                Kamu di sini
              </div>
            `);
        }
        setLocating(false);
      },
      (err) => {
        console.error('Locate user error:', err);
        alert('Gagal mendeteksi lokasi. Pastikan GPS aktif.');
        setLocating(false);
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <div style={{ position: 'relative', flex: 1, height: '100%' }}>
      <div ref={mapContainerRef} style={{ width: '100%', height: '100%', outline: 'none' }} />

      <button
        onClick={locateUser}
        disabled={locating}
        className="btn btn-secondary btn-icon"
        style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          zIndex: 800,
          boxShadow: 'var(--shadow-lg)',
          backgroundColor: '#ffffff',
          borderColor: '#e2e8f0',
          color: '#1e293b'
        }}
        title="Temukan posisi saya"
      >
        <Navigation size={18} />
      </button>

      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        zIndex: 800,
        backgroundColor: 'rgba(8, 9, 14, 0.88)',
        backdropFilter: 'blur(8px)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 14px',
        color: 'var(--text-secondary)',
        fontSize: '0.75rem',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        pointerEvents: 'none',
        boxShadow: 'var(--shadow-lg)',
        borderLeft: isAdminMode ? '3px solid var(--primary)' : '1px solid var(--border)',
        transition: 'all 0.3s ease'
      }}>
        <div style={{
          backgroundColor: isAdminMode ? 'rgba(251, 191, 36, 0.1)' : 'rgba(255,255,255,0.05)',
          padding: '4px',
          borderRadius: '4px',
          display: 'flex',
          alignItems: 'center'
        }}>
          💡
        </div>
        <span>
          {isAdminMode ? (
            <strong style={{ color: 'var(--primary)' }}>ADMIN MODE: Klik peta untuk mendaftarkan warkop baru</strong>
          ) : (
            'Klik titik marker warkop untuk membuka cerita dan menu'
          )}
        </span>
      </div>
    </div>
  );
}
