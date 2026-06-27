import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Map, BookOpen, Star, Shield, ArrowRight } from 'lucide-react';
import { db } from '../services/db';

export default function Welcome() {
  const navigate = useNavigate();

  const handleStart = () => {
    localStorage.setItem('dw_welcome_seen', 'true');
    navigate('/explore');
  };

  // Pull dynamic statistics from db
  const allWarkops = db.getAllWarkops();
  const totalWarkops = allWarkops.length;
  const totalReviews = allWarkops.reduce((sum, w) => sum + (w.reviews ? w.reviews.length : 0), 0);

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'radial-gradient(circle at center, rgba(16, 18, 28, 0.98) 0%, rgba(6, 7, 11, 0.99) 100%)',
      backdropFilter: 'blur(20px)',
      padding: 'var(--space-md)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background drifting coffee beans */}
      <div className="beans-container">
        <div className="bean bean-1">☕</div>
        <div className="bean bean-2">☕</div>
        <div className="bean bean-3">☕</div>
        <div className="bean bean-4">☕</div>
      </div>

      {/* Decorative Radial glow spots */}
      <div style={{
        position: 'absolute',
        width: '450px',
        height: '450px',
        background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 70%)',
        top: '8%',
        left: '18%',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute',
        width: '450px',
        height: '450px',
        background: 'radial-gradient(circle, rgba(251, 191, 36, 0.06) 0%, transparent 70%)',
        bottom: '8%',
        right: '18%',
        pointerEvents: 'none'
      }} />

      {/* Main Glass Panel Card */}
      <div 
        className="scale-in"
        style={{
          width: '100%',
          maxWidth: '680px',
          background: 'rgba(16, 18, 28, 0.75)',
          border: '1px solid rgba(139, 92, 246, 0.25)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.8), var(--shadow-glow)',
          padding: 'var(--space-xl) var(--space-lg)',
          position: 'relative',
          overflow: 'hidden',
          zIndex: 2
        }}
      >
        {/* Top border neon line */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: '10%',
          right: '10%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--primary), var(--accent), transparent)'
        }} />

        {/* Header Branding with 3D Coffee Cup Scene */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 'var(--space-md)' }}>
          
          {/* Interactive 3D Coffee Cup Scene */}
          <div className="coffee-3d-scene">
            <div className="coffee-3d-cup">
              <div className="steam-wrapper">
                <div className="steam-line steam-1"></div>
                <div className="steam-line steam-2"></div>
                <div className="steam-line steam-3"></div>
              </div>
              <div className="cup-body">
                <div className="cup-brand">☕</div>
              </div>
              <div className="cup-handle"></div>
              <div className="cup-saucer"></div>
            </div>
          </div>

          <h1 style={{
            fontSize: '2.5rem',
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            background: 'linear-gradient(135deg, #ffffff 60%, var(--primary) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '10px'
          }}>
            DiaryWarkop Banda Aceh
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '480px', lineHeight: 1.5 }}>
            Dokumentasikan Momen Ngopi, Temukan Sanger Orisinal Terpopuler, dan Bagikan Cerita Kopi Khas Serambi Mekkah.
          </p>
        </div>

        {/* Stats Dashboard */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-md)',
          justifyContent: 'center',
          marginBottom: 'var(--space-lg)'
        }}>
          <div style={{
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '12px 24px',
            textAlign: 'center',
            minWidth: '130px'
          }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
              {totalWarkops}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>
              Warkop Terdaftar
            </div>
          </div>
          <div style={{
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid var(--border)',
            borderRadius: '16px',
            padding: '12px 24px',
            textAlign: 'center',
            minWidth: '130px'
          }}>
            <div style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent)' }}>
              {totalReviews}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>
              Cerita Terbagikan
            </div>
          </div>
        </div>

        {/* Features list */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '16px',
          marginBottom: 'var(--space-xl)'
        }}>
          {/* Feature 1 */}
          <div style={{
            display: 'flex',
            gap: '12px',
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.03)',
            padding: '14px',
            borderRadius: '12px'
          }}>
            <div style={{ color: 'var(--primary)', marginTop: '2px' }}>
              <Map size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '0.85rem', color: '#ffffff', marginBottom: '4px' }}>Peta Kopi Interaktif</h3>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Navigasi visual ke seluruh kedai kopi legendaris di Banda Aceh dengan peta jalan berwarna-warni.
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div style={{
            display: 'flex',
            gap: '12px',
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.03)',
            padding: '14px',
            borderRadius: '12px'
          }}>
            <div style={{ color: 'var(--accent)', marginTop: '2px' }}>
              <BookOpen size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '0.85rem', color: '#ffffff', marginBottom: '4px' }}>Diary Kopi Digital</h3>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Buku harian terbuka untuk berbagi cerita nongkrong unik dan membaca momen kopi orang lain.
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div style={{
            display: 'flex',
            gap: '12px',
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.03)',
            padding: '14px',
            borderRadius: '12px'
          }}>
            <div style={{ color: 'var(--primary)', marginTop: '2px' }}>
              <Star size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '0.85rem', color: '#ffffff', marginBottom: '4px' }}>Sanger Meter Rating</h3>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Penilaian tingkat orisinalitas racikan sanger (setengah susu setengah kopi khas Aceh) terpercaya.
              </p>
            </div>
          </div>

          {/* Feature 4 */}
          <div style={{
            display: 'flex',
            gap: '12px',
            background: 'rgba(255,255,255,0.01)',
            border: '1px solid rgba(255,255,255,0.03)',
            padding: '14px',
            borderRadius: '12px'
          }}>
            <div style={{ color: 'var(--accent)', marginTop: '2px' }}>
              <Shield size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '0.85rem', color: '#ffffff', marginBottom: '4px' }}>Panel Kendali Otoritas</h3>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', lineHeight: 1.4 }}>
                Akses terverifikasi bagi admin untuk mengedit ulasan, data menu, atau menambahkan warkop baru.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Launch Button */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            onClick={handleStart}
            className="btn btn-primary"
            style={{
              padding: '14px 40px',
              borderRadius: '30px',
              fontSize: '0.95rem',
              fontWeight: 700,
              gap: '10px',
              boxShadow: 'var(--shadow-glow), 0 0 30px rgba(139, 92, 246, 0.4)'
            }}
          >
            Mulai Petualangan Kopi
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
