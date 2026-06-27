import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import WarkopDetail from '../components/warkop/WarkopDetail';
import { db } from '../services/db';

export default function WarkopDetailView({ isAdminMode, setIsAdminMode }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [warkop, setWarkop] = useState(null);
  const [loading, setLoading] = useState(true);

  // Sync dynamic stats from db
  const [totalWarkops, setTotalWarkops] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const fetchWarkop = useCallback(() => {
    setLoading(true);
    const item = db.getAllWarkops().find(w => w.id === id);
    setWarkop(item || null);
    
    const all = db.getAllWarkops();
    setTotalWarkops(all.length);
    setTotalReviews(all.reduce((sum, w) => sum + w.reviews.length, 0));
    setLoading(false);
  }, [id]);

  useEffect(() => {
    db.init();
    fetchWarkop();
  }, [fetchWarkop]);

  const handleWarkopUpdated = (refreshed) => {
    setWarkop(refreshed);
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
      {/* Top Navbar */}
      <Navbar
        searchQuery=""
        setSearchQuery={() => {}}
        totalWarkops={totalWarkops}
        totalReviews={totalReviews}
        isAdminMode={isAdminMode}
        onAdminToggleClick={handleAdminToggleClick}
        onOpenWelcome={() => navigate('/welcome')}
      />

      <main className="main-content" style={{ display: 'block', overflow: 'hidden' }}>
        {loading ? (
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
            Memuat detail warkop...
          </div>
        ) : !warkop ? (
          <div style={{ padding: 'var(--space-xl)', textAlign: 'center' }}>
            <h2 style={{ marginBottom: '12px' }}>Warkop Tidak Ditemukan</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-md)' }}>Kedai kopi dengan ID {id} tidak ada di database.</p>
            <button className="btn btn-secondary" onClick={() => navigate('/explore')}>Kembali ke Peta</button>
          </div>
        ) : (
          /* Full Page detail container card */
          <div className="warkop-detail-wrapper">
            {/* Styled via responsive warkop-detail-panel in index.css */}
            <div className="warkop-detail-panel">
              <WarkopDetail
                warkop={warkop}
                onBack={() => navigate('/explore')}
                onWarkopUpdated={handleWarkopUpdated}
                isAdminMode={isAdminMode}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
