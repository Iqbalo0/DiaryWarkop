import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { db } from '../services/db';
import { Lock, Eye, EyeOff, ShieldAlert, Trash2, ArrowLeft, Plus } from 'lucide-react';

export default function AdminDashboard({ isAdminMode, setIsAdminMode }) {
  const navigate = useNavigate();
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [adminError, setAdminError] = useState('');
  const [adminModalShaking, setAdminModalShaking] = useState(false);

  const [warkops, setWarkops] = useState([]);
  const [totalWarkops, setTotalWarkops] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);

  const loadData = () => {
    const all = db.getAllWarkops();
    setWarkops(all);
    setTotalWarkops(all.length);
    setTotalReviews(all.reduce((sum, w) => sum + w.reviews.length, 0));
  };

  useEffect(() => {
    db.init();
    loadData();
  }, []);

  const handleAdminSubmit = (e) => {
    if (e) e.preventDefault();
    if (db.verifyAdminPasscode(pin)) {
      setIsAdminMode(true);
      setPin('');
      loadData();
    } else {
      setAdminError('Akses Ditolak. Kode Passcode Salah.');
      setAdminModalShaking(true);
      setPin('');
      setTimeout(() => setAdminModalShaking(false), 500);
    }
  };

  const handleKeypadPress = (val) => {
    setAdminError('');
    if (val === 'CLR') {
      setPin('');
    } else if (val === 'DEL') {
      setPin(prev => prev.slice(0, -1));
    } else {
      if (pin.length < 16) {
        setPin(prev => prev + val);
      }
    }
  };

  const handleDeleteWarkop = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus warkop ini secara permanen dari database?')) {
      db.deleteWarkop(id);
      loadData();
    }
  };

  const handleLogout = () => {
    setIsAdminMode(false);
    navigate('/explore');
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
        onAdminToggleClick={handleLogout}
        onOpenWelcome={() => navigate('/welcome')}
      />

      <main className="main-content" style={{ display: 'block', overflowY: 'auto', padding: 'var(--space-lg)' }}>
        {!isAdminMode ? (
          /* STATE A: Secure circular vault keypad login */
          <div style={{
            maxWidth: '440px',
            margin: '60px auto',
            animation: adminModalShaking ? 'shake 0.5s' : 'scale-in 0.35s ease'
          }} className="glass-panel scale-in">
            <div style={{ padding: 'var(--space-lg)' }}>
              <div style={{
                width: '64px', height: '64px',
                background: 'linear-gradient(135deg, rgba(239,68,68,0.1), rgba(217,119,6,0.05))',
                border: '1px solid rgba(217,119,6,0.35)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                margin: '0 auto var(--space-md) auto',
                boxShadow: '0 0 25px rgba(217,119,6,0.2)',
                position: 'relative'
              }}>
                {adminError ? <ShieldAlert size={26} color="var(--error)" /> : <Lock size={26} color="var(--accent)" />}
                <span style={{
                  position: 'absolute', bottom: '2px', right: '2px',
                  width: '10px', height: '10px',
                  borderRadius: '50%',
                  backgroundColor: adminError ? 'var(--error)' : 'var(--success)',
                  boxShadow: `0 0 10px ${adminError ? 'var(--error)' : 'var(--success)'}`
                }} />
              </div>

              <h2 style={{ textAlign: 'center', fontSize: '1.25rem', marginBottom: '6px', fontFamily: 'var(--font-heading)' }}>
                Vault Enkripsi Admin
              </h2>
              <p style={{ textAlign: 'center', fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 'var(--space-lg)' }}>
                Gunakan keypad akrilik untuk memasukkan kode akses.
              </p>

              <form onSubmit={handleAdminSubmit}>
                <div style={{ position: 'relative', marginBottom: 'var(--space-md)' }}>
                  <Input
                    label="Kode PIN Otoritas"
                    type={showPin ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={pin}
                    onChange={(e) => { setPin(e.target.value); setAdminError(''); }}
                    autoFocus
                    style={{ 
                      paddingRight: '44px', 
                      letterSpacing: showPin ? 'normal' : '0.25em',
                      textAlign: 'center',
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: 'var(--accent)',
                      borderColor: adminError ? 'var(--error)' : 'var(--border)'
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPin(!showPin)}
                    style={{
                      position: 'absolute', right: '12px', top: '38px',
                      background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', zIndex: 10
                    }}
                  >
                    {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                
                {adminError && (
                  <div style={{ 
                    fontSize: '0.75rem', 
                    color: 'var(--error)', 
                    marginTop: '-8px', 
                    marginBottom: '12px', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    gap: '4px',
                    fontWeight: 600
                  }}>
                    ✕ {adminError}
                  </div>
                )}

                {/* Symmetrical Circular keypad */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 60px)',
                  gap: '12px 18px',
                  justifyContent: 'center',
                  marginBottom: 'var(--space-lg)',
                  marginTop: '8px'
                }}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 'CLR', 0, 'DEL'].map((btnVal, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="keypad-btn"
                      onClick={() => {
                        if (typeof btnVal === 'number') {
                          handleKeypadPress(btnVal.toString());
                        } else {
                          handleKeypadPress(btnVal);
                        }
                      }}
                      style={{
                        fontSize: typeof btnVal === 'string' ? '0.72rem' : '1.2rem',
                        color: typeof btnVal === 'string' ? 'var(--text-muted)' : '#ffffff'
                      }}
                    >
                      {btnVal}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                  <Button onClick={() => navigate('/explore')} style={{ flex: 1 }}>Batal</Button>
                  <Button type="submit" variant="primary" style={{ flex: 1 }} disabled={!pin.trim()} icon={<Lock size={15} />}>
                    Buka Kunci
                  </Button>
                </div>
              </form>
            </div>
          </div>
        ) : (
          /* STATE B: Authorized Admin control dashboard */
          <div style={{ maxWidth: '900px', margin: '0 auto', animation: 'slide-in 0.4s ease' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
              <div>
                <h1 style={{ fontSize: '1.75rem', fontFamily: 'var(--font-heading)', color: '#ffffff' }}>
                  Otoritas Sistem Terverifikasi
                </h1>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                  Kelola data warkop, tambah koordinat kopi baru, atau edit review momen secara realtime.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button className="btn btn-secondary" onClick={() => navigate('/explore')}>
                  <ArrowLeft size={16} />
                  Lihat Peta
                </button>
                <button className="btn btn-danger" onClick={handleLogout}>
                  Keluar Admin
                </button>
              </div>
            </div>

            {/* Quick stats widgets */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: 'var(--space-lg)' }}>
              <div className="glass-panel" style={{ padding: '18px', borderRadius: '12px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Kedai Kopi</span>
                <h3 style={{ fontSize: '1.75rem', color: 'var(--primary)', marginTop: '4px' }}>{totalWarkops} Warkop</h3>
              </div>
              <div className="glass-panel" style={{ padding: '18px', borderRadius: '12px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ulasan Cerita Terverifikasi</span>
                <h3 style={{ fontSize: '1.75rem', color: 'var(--accent)', marginTop: '4px' }}>{totalReviews} Diary</h3>
              </div>
              <div className="glass-panel" style={{ padding: '18px', borderRadius: '12px' }}>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Panduan Penggunaan</span>
                <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', marginTop: '8px', lineHeight: 1.4 }}>
                  Untuk mendaftarkan warkop baru di titik yang presisi, <strong>klik peta di dashboard eksplorasi</strong>.
                </p>
              </div>
            </div>

            {/* Managed Warkops List */}
            <div className="glass-panel" style={{ borderRadius: '16px', overflow: 'hidden' }}>
              <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ fontSize: '1rem', color: '#ffffff' }}>Manajemen Kedai Kopi</h3>
                <button className="btn btn-primary" onClick={() => navigate('/explore')} style={{ padding: '8px 16px', fontSize: '0.8rem' }}>
                  <Plus size={14} />
                  Tambah di Peta
                </button>
              </div>

              <div style={{ padding: '10px 0' }}>
                {warkops.length === 0 ? (
                  <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Belum ada warkop terdaftar.</div>
                ) : (
                  warkops.map((w) => (
                    <div
                      key={w.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 20px',
                        borderBottom: '1px solid rgba(255,255,255,0.02)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '40px', height: '40px', borderRadius: '8px', overflow: 'hidden', background: '#1c1c1e' }}>
                          <img src={w.coverImage} alt={w.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div>
                          <h4 style={{ fontSize: '0.9rem', color: '#ffffff' }}>{w.name}</h4>
                          <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>📍 {w.address}</span>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem' }} onClick={() => navigate('/warkop/' + w.id)}>
                          Detail
                        </button>
                        <button className="btn btn-danger" style={{ padding: '6px 12px', fontSize: '0.75rem', backgroundColor: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.2)' }} onClick={() => handleDeleteWarkop(w.id)}>
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
