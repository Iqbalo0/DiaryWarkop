import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Map from '../components/map/InteractiveMap';
import Sidebar from '../components/layout/Sidebar';
import { db } from '../services/db';

export default function MapExplore({ isAdminMode, setIsAdminMode }) {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFacilities, setActiveFacilities] = useState([]);
  const [minSangerRating, setMinSangerRating] = useState(0);

  const [warkops, setWarkops] = useState([]);
  const [, setUserLocation] = useState(null);

  const [totalWarkops, setTotalWarkops] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  // Load warkops from local storage DB based on filter parameters
  const loadWarkops = useCallback(() => {
    const filtered = db.queryWarkops(searchQuery, activeFacilities, minSangerRating);
    setWarkops(filtered);

    const all = db.getAllWarkops();
    setTotalWarkops(all.length);
    setTotalReviews(all.reduce((sum, w) => sum + w.reviews.length, 0));
  }, [searchQuery, activeFacilities, minSangerRating]);

  useEffect(() => {
    db.init();
    loadWarkops();
  }, [loadWarkops]);

  // Click handler on map
  const handleMapClick = (latlng) => {
    if (isAdminMode) {
      // Go to dedicated add warkop route
      navigate(`/admin/add?lat=${latlng.lat}&lng=${latlng.lng}`);
    }
  };

  const handleSelectWarkop = (warkop) => {
    if (warkop) {
      navigate(`/warkop/${warkop.id}`);
    }
  };

  const handleAdminToggleClick = () => {
    if (isAdminMode) {
      setIsAdminMode(false);
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="app-container">
      {/* Top Header Navbar */}
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalWarkops={totalWarkops}
        totalReviews={totalReviews}
        isAdminMode={isAdminMode}
        onAdminToggleClick={handleAdminToggleClick}
        onOpenWelcome={() => navigate('/welcome')}
      />

      {/* Main Exploration Grid */}
      <main className="main-content">
        {/* Map Area */}
        <div style={{ flex: 1, height: '100%' }}>
          <Map
            warkops={warkops}
            selectedWarkop={null}
            onSelectWarkop={handleSelectWarkop}
            onMapClick={handleMapClick}
            setUserLocation={setUserLocation}
            isAdminMode={isAdminMode}
            newWarkopCoords={null}
          />
        </div>

        {/* Sidebar list (selectedWarkop is null to show main listing) */}
        <Sidebar
          warkops={warkops}
          selectedWarkop={null}
          setSelectedWarkop={handleSelectWarkop}
          activeFacilities={activeFacilities}
          setActiveFacilities={setActiveFacilities}
          minSangerRating={minSangerRating}
          setMinSangerRating={setMinSangerRating}
          newWarkopCoords={null}
          setNewWarkopCoords={() => {}}
          onWarkopAdded={() => {}}
          isAdminMode={isAdminMode}
        />
      </main>
    </div>
  );
}
