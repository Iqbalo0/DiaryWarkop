import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, Search, BookOpen, Compass, Lock, Unlock, Sparkles } from 'lucide-react';
import Button from '../ui/Button';

export default function Navbar({
  searchQuery,
  setSearchQuery,
  totalWarkops,
  totalReviews,
  isAdminMode,
  onAdminToggleClick,
  onOpenWelcome
}) {
  return (
    <nav className="glass-panel" style={{
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 var(--space-lg)',
      borderBottom: '1px solid var(--border)',
      position: 'relative',
      zIndex: 1000
    }}>
      {/* Brand Logo (wrapped in a Router Link for home navigation) */}
      <Link to="/explore" style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 'var(--space-sm)', 
        textDecoration: 'none', 
        color: 'inherit',
        cursor: 'pointer'
      }}>
        <div style={{
          backgroundColor: 'var(--primary)',
          padding: '8px',
          borderRadius: '10px',
          boxShadow: 'var(--shadow-glow)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease'
        }} className="brand-logo-container">
          <Coffee size={20} color="#ffffff" />
        </div>
        <div>
          <h1 style={{ fontSize: '1.25rem', lineHeight: 1.1, letterSpacing: '-0.02em', fontWeight: 700 }}>
            DiaryWarkop
          </h1>
          <span style={{ fontSize: '0.7rem', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
            Banda Aceh Kopi Hub
          </span>
        </div>
      </Link>

      {/* Global Search (Elastic width focus - hide/disable if setSearchQuery is empty helper) */}
      {setSearchQuery && typeof setSearchQuery === 'function' && setSearchQuery.name !== 'noop' ? (
        <div style={{
          position: 'relative',
          width: '100%',
          maxWidth: '380px',
          margin: '0 var(--space-md)'
        }} className="global-search-container">
          <div style={{
            position: 'absolute',
            left: '12px',
            top: '50%',
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Search size={16} />
          </div>
          <input
            type="text"
            placeholder="Cari nama warkop, lokasi, atau menu khas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="form-input search-input-field"
            style={{
              paddingLeft: '36px',
              height: '38px',
              fontSize: '0.9rem',
              backgroundColor: 'rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
          />
        </div>
      ) : (
        <div style={{ flex: 1, maxWidth: '380px' }} /> /* Spacing placeholder for layout alignment */
      )}

      {/* Stats & Admin Dashboard */}
      <div className="stats-dashboard" style={{
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-md)'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-xs)',
          backgroundColor: 'rgba(255,255,255,0.03)',
          padding: '6px 12px',
          borderRadius: '20px',
          border: '1px solid var(--border)'
        }}>
          <Compass size={14} style={{ color: 'var(--primary)' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <strong>{totalWarkops}</strong> Warkop
          </span>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-xs)',
          backgroundColor: 'rgba(255,255,255,0.03)',
          padding: '6px 12px',
          borderRadius: '20px',
          border: '1px solid var(--border)'
        }}>
          <BookOpen size={14} style={{ color: 'var(--accent)' }} />
          <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
            <strong>{totalReviews}</strong> Diary
          </span>
        </div>

        {/* Welcome Guide Trigger Button */}
        <Button
          onClick={onOpenWelcome}
          variant="icon"
          className="admin-lock-btn"
          title="Tampilkan Panduan Kopi"
          style={{
            borderColor: 'var(--border)',
            background: 'transparent',
            transition: 'all 0.3s ease'
          }}
        >
          <Sparkles size={16} color="var(--primary)" />
        </Button>

        {/* Lock/Unlock Admin Trigger */}
        <Button
          onClick={onAdminToggleClick}
          variant="icon"
          className={`admin-lock-btn ${isAdminMode ? 'unlocked' : ''}`}
          title={isAdminMode ? 'Keluar dari Mode Admin' : 'Masuk ke Mode Admin'}
          style={{
            borderColor: isAdminMode ? 'var(--accent)' : 'var(--border)',
            background: isAdminMode ? 'rgba(251, 191, 36, 0.08)' : 'transparent',
            boxShadow: isAdminMode ? 'var(--shadow-accent)' : 'none',
            transition: 'all 0.3s ease'
          }}
        >
          {isAdminMode ? <Unlock size={16} color="var(--accent)" /> : <Lock size={16} />}
        </Button>
      </div>

      <style>{`
        .search-input-field:focus {
          border-color: var(--accent) !important;
          box-shadow: 0 0 15px rgba(251, 191, 36, 0.15) !important;
        }
        .brand-logo-container:hover {
          transform: rotate(15deg) scale(1.1);
        }
      `}</style>
    </nav>
  );
}
