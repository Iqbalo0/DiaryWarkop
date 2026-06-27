import React from 'react';
import { ShieldCheck, Star } from 'lucide-react';
import Rating from '../ui/Rating';

export default function DiaryFeed({ reviews = [], onWriteFirstReview }) {
  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffMins < 1) return 'Baru saja';
    if (diffMins < 60) return `${diffMins} menit lalu`;
    if (diffHours < 24) return `${diffHours} jam lalu`;
    if (diffDays === 1) return 'Kemarin';
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div>
      <h4 style={{ fontSize: '0.8rem', color: '#ffffff', marginBottom: 'var(--space-md)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'flex', alignItems: 'center', gap: '6px' }}>
        <Star size={14} color="var(--accent)" />
        Coffee Diary ({reviews.length})
      </h4>

      {reviews.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '30px 0', border: '1px dashed var(--border)', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.01)' }}>
          <div style={{ fontSize: '2rem', marginBottom: '8px' }}>☕</div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Belum ada cerita di warkop ini.</p>
          {onWriteFirstReview && (
            <button onClick={onWriteFirstReview} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', marginTop: '6px' }}>
              Jadilah yang pertama →
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {reviews.map((rev) => (
            <div
              key={rev.id}
              style={{
                background: 'rgba(255,255,255,0.02)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border)',
                padding: '14px',
                transition: 'border-color 0.2s ease'
              }}
            >
              {/* Review Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#ffffff' }}>{rev.userName}</span>
                    {rev.isVerified && (
                      <span className="verified-capsule">
                        <span className="verified-dot" />
                        <ShieldCheck size={11} />
                        Terverifikasi
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{formatTime(rev.timestamp)}</span>
                </div>
                <div style={{ display: 'flex', gap: '1px' }}>
                  <Rating type="coffee" value={rev.sangerRating} interactive={false} size="0.85rem" />
                </div>
              </div>

              {/* Photo */}
              {rev.photo && (
                <div style={{ borderRadius: 'var(--radius-sm)', overflow: 'hidden', marginBottom: '10px', border: '1px solid rgba(255,255,255,0.04)' }}>
                  <img src={rev.photo} alt="Momen Kopi" style={{ width: '100%', maxHeight: '160px', objectFit: 'cover', display: 'block' }} />
                </div>
              )}

              {/* Text */}
              <p style={{ fontSize: '0.8rem', lineHeight: 1.55, color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                "{rev.text}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
