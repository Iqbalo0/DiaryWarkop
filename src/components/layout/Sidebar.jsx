import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import WarkopCard from '../warkop/WarkopCard';
import WarkopDetail from '../warkop/WarkopDetail';
import AddWarkopForm from '../warkop/AddWarkopForm';

export default function Sidebar({
  warkops,
  selectedWarkop,
  setSelectedWarkop,
  activeFacilities,
  setActiveFacilities,
  minSangerRating,
  setMinSangerRating,
  newWarkopCoords,
  setNewWarkopCoords,
  onWarkopAdded,
  isAdminMode
}) {
  const [activeFilterTab, setActiveFilterTab] = useState(false); // filters panel open/close

  const facilityOptions = ['WiFi', '24 Hours', 'AC Room', 'Traditional Brewing', 'Outdoor Area', 'Parking'];

  const handleFacilityToggle = (facility) => {
    if (activeFacilities.includes(facility)) {
      setActiveFacilities(activeFacilities.filter(f => f !== facility));
    } else {
      setActiveFacilities([...activeFacilities, facility]);
    }
  };

  const handleRatingFilterSelect = (rating) => {
    if (minSangerRating === rating) {
      setMinSangerRating(0); // Toggle off if clicked again
    } else {
      setMinSangerRating(rating);
    }
  };

  const hasActiveFilters = activeFacilities.length > 0 || minSangerRating > 0;
  const isFilterActive = activeFilterTab || hasActiveFilters;

  return (
    <aside className="glass-panel" style={{
      width: '380px',
      borderLeft: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10
    }}>
      {/* Mobile Bottom Sheet drag indicator handle */}
      <div className="bottom-sheet-handle" />

      {newWarkopCoords ? (
        /* State A: Add New Warkop Form (Admin Mode) */
        <div style={{ padding: 'var(--space-lg)', flex: 1, overflowY: 'auto' }}>
          <AddWarkopForm
            coords={newWarkopCoords}
            onSave={(newWarkop) => {
              setNewWarkopCoords(null);
              onWarkopAdded(newWarkop); // refresh lists and select new warkop
            }}
            onCancel={() => setNewWarkopCoords(null)}
          />
        </div>
      ) : selectedWarkop ? (
        /* State B: Warkop Detail + Diary Feed */
        <WarkopDetail
          warkop={selectedWarkop}
          onBack={() => setSelectedWarkop(null)}
          onWarkopUpdated={(refreshed) => {
            onWarkopAdded(refreshed);
          }}
          isAdminMode={isAdminMode}
        />
      ) : (
        /* State C: Main List View with Filters Toggle */
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden' }}>
          
          {/* Header Dashboard Stats & Filter Trigger */}
          <div style={{
            padding: 'var(--space-lg) var(--space-lg) var(--space-md) var(--space-lg)',
            borderBottom: '1px solid var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexShrink: 0
          }}>
            <div>
              <h2 style={{ fontSize: '1.1rem', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={16} color="var(--primary)" />
                Temukan Warkop
              </h2>
              <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                Menampilkan {warkops.length} Kedai Sanger
              </span>
            </div>
            
            <button
              onClick={() => setActiveFilterTab(!activeFilterTab)}
              style={{
                background: 'none',
                color: isFilterActive ? 'var(--primary)' : 'var(--text-muted)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '6px 12px',
                borderRadius: '12px',
                backgroundColor: isFilterActive ? 'rgba(251, 191, 36, 0.08)' : 'transparent',
                border: isFilterActive ? '1px solid' : 'none',
                borderColor: isFilterActive ? 'rgba(251, 191, 36, 0.25)' : 'transparent',
                transition: 'all 0.2s ease'
              }}
            >
              ⚡ Filter {activeFacilities.length + (minSangerRating > 0 ? 1 : 0) > 0 ? `(${activeFacilities.length + (minSangerRating > 0 ? 1 : 0)})` : ''}
            </button>
          </div>

          {/* Dynamic Filters Slide-Down Panel */}
          {activeFilterTab && (
            <div
              className="slide-in-container"
              style={{
                padding: 'var(--space-md) var(--space-lg)',
                borderBottom: '1px solid var(--border)',
                backgroundColor: 'rgba(0,0,0,0.15)',
                flexShrink: 0
              }}
            >
              {/* Facility Filter Pills */}
              <div style={{ marginBottom: '14px' }}>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Fasilitas</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {facilityOptions.map((facility) => {
                    const isSelected = activeFacilities.includes(facility);
                    return (
                      <button
                        key={facility}
                        onClick={() => handleFacilityToggle(facility)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '20px',
                          border: '1px solid',
                          borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                          backgroundColor: isSelected ? 'var(--accent-glow)' : 'rgba(255,255,255,0.02)',
                          color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                          fontSize: '0.7rem',
                          fontWeight: isSelected ? 600 : 400,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        {facility}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sanger Score Rating Filter */}
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>Skor Sanger Minimal</div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {[3.0, 4.0, 4.5, 4.8].map((score) => {
                    const isSelected = minSangerRating === score;
                    return (
                      <button
                        key={score}
                        onClick={() => handleRatingFilterSelect(score)}
                        style={{
                          flex: 1,
                          padding: '6px 4px',
                          borderRadius: '8px',
                          border: '1px solid',
                          borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                          backgroundColor: isSelected ? 'rgba(251, 191, 36, 0.08)' : 'rgba(255,255,255,0.02)',
                          color: isSelected ? 'var(--primary)' : 'var(--text-secondary)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        ☕ {score}+
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Scrolling List of Warkops */}
          <div className="sidebar-scroll-container">
            {isAdminMode && (
              <div style={{
                background: 'rgba(251, 191, 36, 0.04)',
                border: '1px dashed rgba(251, 191, 36, 0.25)',
                borderRadius: 'var(--radius-md)',
                padding: '14px',
                marginBottom: '16px',
                textAlign: 'center',
                boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.01)'
              }} className="slide-in-container">
                <span style={{ fontSize: '1.2rem', display: 'block', marginBottom: '4px' }}>📍</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
                  Mode Admin Aktif
                </span>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                  Klik lokasi mana saja di peta untuk mendaftarkan koordinat kedai sanger baru.
                </p>
              </div>
            )}

            {warkops.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Tidak ada kedai kopi yang cocok dengan pencarian Anda.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {warkops.map((warkop) => (
                  <WarkopCard
                    key={warkop.id}
                    warkop={warkop}
                    isSelected={selectedWarkop ? selectedWarkop.id === warkop.id : false}
                    onClick={() => setSelectedWarkop(warkop)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
