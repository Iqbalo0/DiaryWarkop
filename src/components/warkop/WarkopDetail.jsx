import React, { useState } from 'react';
import { ArrowLeft, MapPin, Wifi, Clock, Coffee, Sparkles, Calendar, User, Eye, X, Award, Trash2, Edit, Check } from 'lucide-react';
import Rating from '../ui/Rating';
import Button from '../ui/Button';
import Input from '../ui/Input';
import DiaryForm from './DiaryForm';
import DiaryFeed from './DiaryFeed';
import { db } from '../../services/db';

export default function WarkopDetail({ warkop, onBack, onWarkopUpdated, isAdminMode }) {
  const [activeTab, setActiveTab] = useState('cerita'); // 'cerita', 'menu', 'galeri', 'info'
  const [showDiaryForm, setShowDiaryForm] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  // Admin inline edit
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editFacilities, setEditFacilities] = useState([]);

  const facilityOptions = ['WiFi', '24 Hours', 'AC Room', 'Traditional Brewing', 'Outdoor Area', 'Parking'];

  const getFacilityIcon = (facility) => {
    switch (facility.toLowerCase()) {
      case 'wifi': return <Wifi size={12} />;
      case '24 hours': return <Clock size={12} />;
      default: return <Coffee size={12} />;
    }
  };

  const handleDiarySave = () => {
    setShowDiaryForm(false);
    const updated = db.getWarkopById(warkop.id);
    onWarkopUpdated(updated);
  };

  const handleDiaryCancel = () => {
    setShowDiaryForm(false);
  };

  const formatRupiah = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  // Get gallery reviews photos
  const galleryPhotos = warkop.reviews
    .filter(rev => rev.photo)
    .map(rev => ({
      id: rev.id,
      photo: rev.photo,
      userName: rev.userName,
      timestamp: rev.timestamp
    }));

  // Calculate Busy/Status
  const getBusyStatus = () => {
    const hours = new Date().getHours();
    const is24h = warkop.facilities.some(f => f.toLowerCase().includes('24 hours'));
    
    if (is24h) {
      if (hours >= 20 || hours <= 1) {
        return { text: 'Sangat Ramai 🔥', color: 'var(--primary)' };
      }
      if (hours >= 2 && hours <= 6) {
        return { text: 'Sepi/Tenang ☕', color: 'var(--text-muted)' };
      }
      return { text: 'Ramai Lancar ☕', color: 'var(--success)' };
    } else {
      if (hours >= 19 && hours <= 22) {
        return { text: 'Sangat Ramai 🔥', color: 'var(--primary)' };
      }
      if (hours >= 23 || hours <= 6) {
        return { text: 'Tutup 💤', color: 'var(--error)' };
      }
      return { text: 'Ramai Lancar ☕', color: 'var(--success)' };
    }
  };

  const busyStatus = getBusyStatus();
  const is24Hours = warkop.facilities.some(f => f.toLowerCase().includes('24 hours'));

  const handleEditFacilityToggle = (facility) => {
    if (editFacilities.includes(facility)) {
      setEditFacilities(editFacilities.filter(f => f !== facility));
    } else {
      setEditFacilities([...editFacilities, facility]);
    }
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    if (!editName.trim() || !editAddress.trim()) {
      alert('Nama dan alamat wajib diisi!');
      return;
    }
    const updated = db.updateWarkop(warkop.id, {
      name: editName.trim(),
      address: editAddress.trim(),
      description: editDescription.trim(),
      facilities: editFacilities
    });
    setIsEditing(false);
    onWarkopUpdated(updated);
  };

  const handleDeleteClick = () => {
    if (window.confirm(`Apakah Anda yakin ingin menghapus warkop "${warkop.name}"? Semua review dan cerita di dalamnya akan hilang.`)) {
      db.deleteWarkop(warkop.id);
      onWarkopUpdated(null);
    }
  };

  // Render achievement badges dashboard
  const renderBadgesSection = () => {
    const badges = db.getUserBadges();
    return (
      <div style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(139, 92, 246, 0.12)',
        borderRadius: 'var(--radius-md)',
        padding: '16px',
        marginBottom: 'var(--space-lg)',
        boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.02)'
      }}>
        <h5 style={{ fontSize: '0.74rem', color: '#ffffff', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Award size={14} color="var(--primary)" /> Lencana Pencapaian
        </h5>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
          {Object.entries(badges).map(([key, badge]) => {
            const isUnlocked = badge.unlocked;
            const badgeClass = isUnlocked 
              ? `badge-capsule badge-${key === 'sangerHunter' ? 'sanger-hunter' : key === 'nightOwl' ? 'night-owl' : 'explorer'}` 
              : 'badge-capsule badge-locked';
            
            return (
              <div 
                key={key} 
                className={badgeClass}
                title={badge.desc}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  padding: '10px 4px',
                  height: '84px',
                  borderRadius: '12px',
                  border: isUnlocked ? 'none' : '1px dashed rgba(139, 92, 246, 0.15)'
                }}
              >
                <span style={{ fontSize: '1.4rem', marginBottom: '3px' }}>
                  {key === 'sangerHunter' ? '☕' : key === 'nightOwl' ? '🦇' : '🗺️'}
                </span>
                <span style={{ fontSize: '0.62rem', fontWeight: 800, lineHeight: 1.1 }}>
                  {badge.name.split(' ')[0]}
                </span>
                <span style={{ fontSize: '0.52rem', color: isUnlocked ? 'inherit' : 'var(--text-muted)', marginTop: '2px', fontWeight: 600 }}>
                  {isUnlocked ? 'Terbuka' : 'Terkunci'}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const coverUrl = warkop.coverImage || 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=80';

  return (
    <div className="slide-in-container" style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%', overflow: 'hidden' }}>
      
      {/* Hero Cover Header (Apple/Zomato Style) */}
      <div className="warkop-cover-header">
        <img 
          src={coverUrl} 
          alt={warkop.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        {/* Bottom Dark Shading Overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to bottom, rgba(8, 9, 14, 0.1) 0%, rgba(8, 9, 14, 0.95) 100%)'
        }} />
        
        {/* Floating Back Icon */}
        <Button 
          onClick={onBack} 
          variant="icon" 
          style={{ 
            position: 'absolute', top: '16px', left: '16px', 
            background: 'rgba(8, 9, 14, 0.65)', backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255,255,255,0.08)',
            width: '34px', height: '34px', zIndex: 10
          }}
        >
          <ArrowLeft size={16} color="#ffffff" />
        </Button>
        
        {/* Title and Address aligned bottom-left of photo */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          left: '20px',
          right: '20px',
          zIndex: 10
        }}>
          <h2 style={{ fontSize: '1.25rem', color: '#ffffff', textShadow: '0 2px 4px rgba(0,0,0,0.6)', marginBottom: '2px' }}>
            {warkop.name}
          </h2>
          <span style={{ fontSize: '0.74rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', textShadow: '0 1px 2px rgba(0,0,0,0.6)' }}>
            <MapPin size={11} color="var(--primary)" />
            {warkop.address.split(',')[0]}
          </span>
        </div>
      </div>

      {/* Capsule Tab Switcher Layout */}
      {!showDiaryForm && (
        <div style={{
          display: 'flex',
          backgroundColor: 'rgba(0, 0, 0, 0.45)',
          borderRadius: '25px',
          padding: '4px',
          margin: 'var(--space-md) var(--space-lg) 0 var(--space-lg)',
          border: '1px solid rgba(139, 92, 246, 0.15)',
          flexShrink: 0
        }}>
          {[
            { id: 'cerita', label: '📖 Cerita' },
            { id: 'menu', label: '☕ Menu' },
            { id: 'galeri', label: `📸 Galeri (${galleryPhotos.length})` },
            { id: 'info', label: 'ℹ️ Info' }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setIsEditing(false); }}
                style={{
                  flex: 1,
                  padding: '8px 4px',
                  background: isActive ? 'linear-gradient(135deg, var(--accent), #5b21b6)' : 'none',
                  border: 'none',
                  borderRadius: '20px',
                  color: isActive ? '#ffffff' : 'var(--text-muted)',
                  fontSize: '0.76rem',
                  fontWeight: isActive ? 700 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: isActive ? '0 4px 10px rgba(0,0,0,0.4)' : 'none'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Content Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-lg)' }}>
        {showDiaryForm ? (
          <DiaryForm
            warkop={warkop}
            onSave={handleDiarySave}
            onCancel={handleDiaryCancel}
          />
        ) : (
          <>
            {/* TAB: STORIES */}
            {activeTab === 'cerita' && (
              <div className="tab-slide-container">
                {/* Lencana Badges dashboard */}
                {renderBadgesSection()}

                {/* Sanger Score dashboard */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  background: 'rgba(139,92,246,0.03)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px var(--space-md)',
                  marginBottom: 'var(--space-md)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.4rem' }}>☕</span>
                    <div>
                      <div style={{ fontSize: '0.62rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Rata-rata Sanger</div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--primary)' }}>
                        {warkop.sangerRating > 0 ? `${warkop.sangerRating.toFixed(1)} / 5.0 Sanger` : 'Belum dinilai'}
                      </div>
                    </div>
                  </div>
                  <Rating type="coffee" value={warkop.sangerRating || 0} size="0.8rem" />
                </div>

                <Button 
                  onClick={() => setShowDiaryForm(true)} 
                  variant="primary" 
                  style={{ width: '100%', marginBottom: 'var(--space-lg)', padding: '12px' }}
                  icon={<Coffee size={15} />}
                >
                  Tulis Diary Momen Kopi
                </Button>

                <DiaryFeed
                  reviews={warkop.reviews}
                  onWriteFirstReview={() => setShowDiaryForm(true)}
                />
              </div>
            )}

            {/* TAB: MENU ANDALAN */}
            {activeTab === 'menu' && (
              <div className="tab-slide-container">
                <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: 'var(--space-md)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Sparkles size={14} color="var(--primary)" />
                  Menu Khas Terpopuler
                </h4>

                {(!warkop.menu || warkop.menu.length === 0) ? (
                  <div style={{ textAlign: 'center', padding: '30px 0', border: '1px dashed var(--border)', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.01)' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Belum ada daftar menu untuk warkop ini.</p>
                  </div>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {warkop.menu.map((item, idx) => (
                      <div
                        key={idx}
                        style={{
                          background: 'linear-gradient(135deg, rgba(255,255,255,0.01), rgba(255,255,255,0.02))',
                          borderRadius: 'var(--radius-md)',
                          border: '1px solid var(--border)',
                          padding: '14px',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '12px'
                        }}
                        className="menu-list-item"
                      >
                        <div style={{
                          backgroundColor: 'rgba(139,92,246,0.04)',
                          border: '1px solid rgba(139,92,246,0.12)',
                          borderRadius: '10px',
                          width: '40px', height: '40px',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Coffee size={18} color="var(--primary)" />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '8px', marginBottom: '2px' }}>
                            <h5 style={{ fontSize: '0.85rem', color: '#ffffff', fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {item.name}
                            </h5>
                            <span style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: 800, flexShrink: 0 }}>
                              {formatRupiah(item.price)}
                            </span>
                          </div>
                          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.4, marginBottom: '6px' }}>
                            {item.description}
                          </p>
                          {item.tag && (
                            <span style={{
                              display: 'inline-block',
                              backgroundColor: item.tag.toLowerCase().includes('best') ? 'rgba(251,191,36,0.08)' : 'rgba(255,255,255,0.02)',
                              border: `1px solid ${item.tag.toLowerCase().includes('best') ? 'rgba(251,191,36,0.2)' : 'var(--border)'}`,
                              color: item.tag.toLowerCase().includes('best') ? 'var(--primary)' : 'var(--text-muted)',
                              padding: '2px 8px',
                              borderRadius: '4px',
                              fontSize: '0.62rem',
                              fontWeight: 600
                            }}>
                              {item.tag}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: PHOTOS GRID */}
            {activeTab === 'galeri' && (
              <div className="tab-slide-container">
                <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: 'var(--space-md)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                  Community Photo Grid
                </h4>

                {galleryPhotos.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '45px 20px', border: '1px dashed var(--border)', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.01)' }}>
                    <div style={{ fontSize: '2.2rem', marginBottom: '8px' }}>📸</div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Belum ada foto yang diunggah pengunjung warkop ini.</p>
                  </div>
                ) : (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {galleryPhotos.map((item) => (
                      <div
                        key={item.id}
                        onClick={() => setLightboxPhoto(item)}
                        style={{
                          aspectRatio: '1',
                          borderRadius: 'var(--radius-sm)',
                          overflow: 'hidden',
                          border: '1px solid rgba(255,255,255,0.04)',
                          cursor: 'pointer',
                          position: 'relative'
                        }}
                        className="gallery-grid-item"
                      >
                        <img
                          src={item.photo}
                          alt="Galeri Warkop"
                          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.3s ease' }}
                        />
                        <div style={{
                          position: 'absolute', inset: 0,
                          background: 'rgba(0,0,0,0.5)',
                          opacity: 0,
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: '#ffffff',
                          transition: 'opacity 0.2s ease',
                          fontSize: '0.7rem'
                        }} className="gallery-hover-overlay">
                          <Eye size={16} />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB: INFO & ADMIN INLINE CRUD */}
            {activeTab === 'info' && (
              <div className="tab-slide-container" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                {!isEditing ? (
                  <>
                    {/* Status current box */}
                    <div style={{
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px'
                    }}>
                      <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status Saat Ini</h4>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>Kepadatan:</span>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: busyStatus.color }}>
                            {busyStatus.text}
                          </span>
                        </div>
                        <div>
                          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>Jam Buka:</span>
                          <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {is24Hours ? 'Buka 24 Jam 🕒' : '06:00 - 23:30 WIB 🕒'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* About */}
                    <div>
                      <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Tentang Warkop</h4>
                      <p style={{ fontSize: '0.82rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                        {warkop.description}
                      </p>
                    </div>

                    {/* Facilities */}
                    <div>
                      <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Fasilitas Utama</h4>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                        {warkop.facilities.map((fac) => (
                          <span key={fac} className="facility-tag-item">
                            {getFacilityIcon(fac)} {fac}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Geo Coordinates */}
                    <div>
                      <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Koordinat Lokasi</h4>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span>📍 {warkop.address}</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
                          Lat: {warkop.latitude.toFixed(6)} | Lng: {warkop.longitude.toFixed(6)}
                        </span>
                      </div>
                    </div>

                    {/* Admin Actions */}
                    {isAdminMode && (
                      <div style={{
                        marginTop: 'var(--space-md)',
                        paddingTop: 'var(--space-lg)',
                        borderTop: '1px solid var(--border)',
                        display: 'flex', gap: '10px'
                      }}>
                        <Button 
                          onClick={() => {
                            setEditName(warkop.name);
                            setEditAddress(warkop.address);
                            setEditDescription(warkop.description);
                            setEditFacilities(warkop.facilities);
                            setIsEditing(true);
                          }}
                          variant="secondary"
                          style={{ flex: 1 }}
                          icon={<Edit size={14} />}
                        >
                          Edit Warkop
                        </Button>
                        <Button 
                          onClick={handleDeleteClick} 
                          variant="danger"
                          style={{ flex: 1 }}
                          icon={<Trash2 size={14} />}
                        >
                          Hapus Warkop
                        </Button>
                      </div>
                    )}
                  </>
                ) : (
                  /* Admin Inline Editing Form */
                  <form onSubmit={handleEditSubmit} className="slide-in-container">
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Edit size={16} /> Edit Data Warkop
                    </h4>
                    
                    <Input 
                      label="Nama Warkop" 
                      value={editName} 
                      onChange={(e) => setEditName(e.target.value)} 
                      required 
                    />

                    <Input 
                      label="Alamat Lengkap" 
                      value={editAddress} 
                      onChange={(e) => setEditAddress(e.target.value)} 
                      required 
                    />

                    <Input 
                      label="Deskripsi" 
                      value={editDescription} 
                      onChange={(e) => setEditDescription(e.target.value)} 
                      rows={3} 
                    />

                    <div className="form-group">
                      <label className="form-label">Fasilitas</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
                        {facilityOptions.map((facility) => {
                          const isSelected = editFacilities.includes(facility);
                          return (
                            <label
                              key={facility}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                fontSize: '0.78rem',
                                color: 'var(--text-secondary)',
                                cursor: 'pointer',
                                padding: '8px 10px',
                                borderRadius: 'var(--radius-md)',
                                border: '1px solid',
                                borderColor: isSelected ? 'var(--accent)' : 'var(--border)',
                                backgroundColor: isSelected ? 'rgba(139,92,246,0.08)' : 'transparent',
                                transition: 'all 0.15s ease'
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleEditFacilityToggle(facility)}
                                style={{ accentColor: 'var(--accent)', cursor: 'pointer' }}
                              />
                              {facility}
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', marginTop: 'var(--space-xl)' }}>
                      <Button onClick={() => setIsEditing(false)} style={{ flex: 1 }}>Batal</Button>
                      <Button type="submit" variant="primary" style={{ flex: 1 }} icon={<Check size={14} />}>
                        Simpan
                      </Button>
                    </div>
                  </form>
                )}
              </div>
            )}
          </>
        )}
      </div>

      {/* LIGHTBOX OVERLAY */}
      {lightboxPhoto && (
        <div
          className="fade-in"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 99999,
            backgroundColor: 'rgba(0, 0, 0, 0.9)',
            backdropFilter: 'blur(15px)',
            WebkitBackdropFilter: 'blur(15px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px'
          }}
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            style={{
              position: 'absolute', top: '24px', right: '24px',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
              color: '#ffffff', width: '40px', height: '40px', borderRadius: '50%',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
            }}
          >
            <X size={20} />
          </button>

          <div 
            style={{ position: 'relative', maxWidth: '90%', maxHeight: '75%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.8)' }}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightboxPhoto.photo}
              alt="Momen Kopi Full View"
              style={{ display: 'block', width: 'auto', height: 'auto', maxWidth: '100%', maxHeight: '70vh', objectFit: 'contain' }}
            />
          </div>

          <div 
            style={{
              marginTop: '16px',
              backgroundColor: 'rgba(10,8,7,0.7)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 20px',
              textAlign: 'center',
              maxWidth: '380px',
              color: 'var(--text-secondary)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '4px', fontSize: '0.85rem', fontWeight: 600, color: '#ffffff' }}>
              <User size={13} color="var(--primary)" /> {lightboxPhoto.userName}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <Calendar size={12} /> {new Date(lightboxPhoto.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })} WIB
            </div>
          </div>
        </div>
      )}

      <style>{`
        .menu-list-item:hover {
          border-color: rgba(139, 92, 246, 0.35) !important;
          background: rgba(255,255,255,0.03) !important;
          box-shadow: 0 4px 15px rgba(0,0,0,0.4);
        }
        .gallery-grid-item:hover img {
          transform: scale(1.1);
        }
        .gallery-grid-item:hover .gallery-hover-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </div>
  );
}
