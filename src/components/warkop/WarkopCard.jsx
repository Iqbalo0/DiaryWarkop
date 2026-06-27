import React from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import Rating from '../ui/Rating';

export default function WarkopCard({ warkop, isSelected, onClick }) {
  const is24h = warkop.facilities.some(f => f.toLowerCase().includes('24 hours'));

  return (
    <div
      onClick={onClick}
      className={`warkop-card-item ${isSelected ? 'active steaming-card' : ''}`}
      style={{
        padding: 'var(--space-md)',
        cursor: 'pointer',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px'
      }}
    >
      {/* Card Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <h3 style={{
          fontSize: '0.95rem',
          color: isSelected ? 'var(--accent)' : '#ffffff',
          fontWeight: 700,
          flex: 1,
          minWidth: 0,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          transition: 'color 0.2s ease'
        }}>
          {warkop.name}
        </h3>
        {is24h && (
          <span style={{
            fontSize: '0.6rem',
            backgroundColor: 'rgba(251, 191, 36, 0.08)',
            border: '1px solid rgba(251, 191, 36, 0.25)',
            color: 'var(--accent)',
            padding: '2px 8px',
            borderRadius: '20px',
            fontWeight: 800,
            whiteSpace: 'nowrap',
            letterSpacing: '0.05em'
          }}>
            🕒 24 JAM
          </span>
        )}
      </div>

      {/* Address */}
      <p style={{
        fontSize: '0.74rem',
        color: 'var(--text-muted)',
        lineHeight: 1.4,
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
        margin: '2px 0 6px 0'
      }}>
        <MapPin size={11} color="var(--primary)" style={{ flexShrink: 0 }} />
        <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{warkop.address}</span>
      </p>

      {/* Card Footer */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderTop: '1px solid rgba(217, 119, 6, 0.08)',
        paddingTop: '8px',
        marginTop: '2px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Rating type="coffee" value={warkop.sangerRating || 0} size="0.75rem" />
          <span style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            color: isSelected ? '#ffffff' : 'var(--accent)',
            marginLeft: '2px'
          }}>
            {warkop.sangerRating > 0 ? warkop.sangerRating.toFixed(1) : '-'}
          </span>
        </div>
        
        <span style={{
          fontSize: '0.65rem',
          color: 'var(--text-muted)',
          display: 'flex',
          alignItems: 'center',
          gap: '3px',
          fontWeight: 500
        }}>
          <Sparkles size={10} color="var(--accent)" />
          {warkop.reviews.length} Ulasan
        </span>
      </div>
    </div>
  );
}
