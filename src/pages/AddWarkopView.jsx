import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import AddWarkopForm from '../components/warkop/AddWarkopForm';
import { db } from '../services/db';

export default function AddWarkopView({ isAdminMode, setIsAdminMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  
  const lat = parseFloat(query.get('lat'));
  const lng = parseFloat(query.get('lng'));

  const [coords, setCoords] = useState(null);

  // Stats summaries for navbar
  const [totalWarkops, setTotalWarkops] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  useEffect(() => {
    // Redirect if they try to access Add page without admin authentication
    if (!isAdminMode) {
      navigate('/admin');
      return;
    }

    if (!isNaN(lat) && !isNaN(lng)) {
      setCoords({ lat, lng });
    } else {
      alert('Koordinat titik warkop tidak valid. Silakan tentukan lokasi dari peta dashboard.');
      navigate('/explore');
      return;
    }

    db.init();
    const all = db.getAllWarkops();
    setTotalWarkops(all.length);
    setTotalReviews(all.reduce((sum, w) => sum + w.reviews.length, 0));
  }, [lat, lng, isAdminMode, navigate]);

  const handleSave = (newWarkop) => {
    db.addWarkop(newWarkop);
    navigate(`/warkop/${newWarkop.id}`);
  };

  const handleAdminToggleClick = () => {
    setIsAdminMode(false);
    navigate('/explore');
  };

  return (
    <div className="app-container">
      {/* Navbar header */}
      <Navbar
        searchQuery=""
        setSearchQuery={() => {}}
        totalWarkops={totalWarkops}
        totalReviews={totalReviews}
        isAdminMode={isAdminMode}
        onAdminToggleClick={handleAdminToggleClick}
        onOpenWelcome={() => navigate('/welcome')}
      />

      <main className="main-content" style={{ display: 'block', overflowY: 'auto' }}>
        {coords && (
          <div style={{
            maxWidth: '680px',
            margin: 'var(--space-md) auto',
            padding: '0 var(--space-md)',
            animation: 'slide-in 0.4s ease'
          }}>
            <div className="glass-panel" style={{
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--space-lg)',
              boxShadow: 'var(--shadow-lg)'
            }}>
              <AddWarkopForm
                coords={coords}
                onSave={handleSave}
                onCancel={() => navigate('/explore')}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
