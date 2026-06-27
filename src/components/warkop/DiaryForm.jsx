import React, { useState, useEffect, useCallback } from 'react';
import { Camera, RefreshCw, CheckCircle2, ShieldCheck, MapPin, Loader2, Coffee } from 'lucide-react';
import imageCompression from 'browser-image-compression';
import { db } from '../../services/db';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Rating from '../ui/Rating';
import useGeolocation from '../../hooks/useGeolocation';

export default function DiaryForm({ warkop, onSave, onCancel }) {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [sangerRating, setSangerRating] = useState(5);
  const [text, setText] = useState('');

  const {
    loading: checkingLocation,
    error: geoError,
    distance,
    isVerified,
    getPosition
  } = useGeolocation();

  const [photoBase64, setPhotoBase64] = useState('');
  const [compressing, setCompressing] = useState(false);
  const [compressionMetrics, setCompressionMetrics] = useState(null);

  const verifyLocation = useCallback(() => {
    getPosition(warkop.latitude, warkop.longitude).catch((err) => {
      console.warn('Geolocation calculation error:', err);
    });
  }, [warkop, getPosition]);

  useEffect(() => {
    verifyLocation();
  }, [verifyLocation]);

  // HTML5 Canvas Fallback compression
  const compressImageFallback = (file) => {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target.result;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          const maxDimension = 800;
          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
      };
    });
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setCompressing(true);
    setCompressionMetrics(null);
    const originalSizeMB = (file.size / (1024 * 1024)).toFixed(2);
    
    try {
      // Primary compression: browser-image-compression
      const compressedFile = await imageCompression(file, { 
        maxSizeMB: 0.15, 
        maxWidthOrHeight: 800, 
        useWebWorker: true 
      });
      const compressedSizeKB = (compressedFile.size / 1024).toFixed(1);
      const savings = (100 - (compressedFile.size / file.size) * 100).toFixed(0);
      
      const reader = new FileReader();
      reader.readAsDataURL(compressedFile);
      reader.onloadend = () => {
        setPhotoBase64(reader.result);
        setCompressionMetrics({ 
          original: `${originalSizeMB} MB`, 
          compressed: `${compressedSizeKB} KB`, 
          savings: `${savings}%` 
        });
        setCompressing(false);
      };
    } catch (error) {
      console.warn('browser-image-compression failed, using canvas fallback:', error);
      try {
        // Fallback compression via Canvas
        const fallbackBase64 = await compressImageFallback(file);
        setPhotoBase64(fallbackBase64);
        
        // Estimate base64 size in KB: size_in_bytes = (string_length * 3) / 4
        const estimatedSizeKB = ((fallbackBase64.length * 3) / 4 / 1024).toFixed(1);
        const originalBytes = file.size;
        const compressedBytes = (fallbackBase64.length * 3) / 4;
        const savings = (100 - (compressedBytes / originalBytes) * 100).toFixed(0);

        setCompressionMetrics({ 
          original: `${originalSizeMB} MB`, 
          compressed: `${estimatedSizeKB} KB`, 
          savings: `${savings}% (Canvas Fallback)` 
        });
      } catch (fallbackError) {
        console.error('All compression methods failed:', fallbackError);
        alert('Gagal mengunggah foto. Pastikan format gambar valid.');
      } finally {
        setCompressing(false);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) { 
      alert('Mohon tulis cerita kopimu terlebih dahulu!'); 
      return; 
    }
    
    db.addDiaryEntry(warkop.id, { 
      userName: userName.trim() || 'Anonim Kupi', 
      rating, 
      sangerRating, 
      photo: photoBase64, 
      text: text.trim(), 
      isVerified 
    });
    
    onSave();
  };

  return (
    <div className="slide-in-container" style={{
      background: 'rgba(255,255,255,0.02)',
      borderRadius: 'var(--radius-lg)',
      padding: 'var(--space-lg)',
      border: '1px solid var(--border)'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
        <h3 style={{ fontSize: '1.1rem', color: '#ffffff' }}>Bagikan Momen Kopi</h3>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>di {warkop.name}</span>
      </div>

      <form onSubmit={handleSubmit}>
        {/* Geolocation Banner */}
        <div style={{
          background: isVerified ? 'rgba(16,185,129,0.05)' : 'rgba(0,0,0,0.2)',
          borderRadius: 'var(--radius-md)',
          padding: '12px',
          border: `1px solid ${isVerified ? 'rgba(16,185,129,0.2)' : 'var(--border)'}`,
          marginBottom: 'var(--space-md)',
          transition: 'all 0.3s ease'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {isVerified ? (
                <span className="verified-capsule">
                  <span className="verified-dot" />
                  <ShieldCheck size={12} />
                  Pengunjung Terverifikasi
                </span>
              ) : (
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: '6px',
                  background: 'rgba(251,191,36,0.08)', border: '1px solid rgba(251,191,36,0.2)',
                  padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 600, color: '#fbbf24'
                }}>
                  <MapPin size={12} /> Pengunjung Virtual
                </span>
              )}
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                {checkingLocation ? 'Mendeteksi GPS...' : distance !== null
                  ? (distance <= 150 ? 'GPS terdeteksi di lokasi!' : `${(distance / 1000).toFixed(2)} km dari warkop`)
                  : 'GPS tidak aktif.'}
              </div>
            </div>
            <Button 
              onClick={verifyLocation} 
              disabled={checkingLocation}
              style={{ padding: '5px 10px', fontSize: '0.72rem', height: '28px' }}
            >
              {checkingLocation ? <Loader2 size={11} className="spin-animation" /> : <RefreshCw size={11} />}
              {checkingLocation ? 'Mencari...' : 'Refresh'}
            </Button>
          </div>
          {geoError && <div style={{ fontSize: '0.7rem', color: 'var(--error)', marginTop: '8px' }}>{geoError}</div>}
        </div>

        {/* Username */}
        <Input 
          label="Nama Kamu" 
          placeholder="Anonim Kupi" 
          value={userName} 
          onChange={(e) => setUserName(e.target.value)} 
        />

        {/* Ratings */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)', marginBottom: 'var(--space-md)' }}>
          <div>
            <label className="form-label">Rating Vibes</label>
            <div style={{ marginTop: '8px' }}>
              <Rating type="star" value={rating} onChange={setRating} interactive={true} size="1.2rem" />
            </div>
          </div>
          <div>
            <label className="form-label">Sanger Meter</label>
            <div style={{ marginTop: '8px' }}>
              <Rating type="coffee" value={sangerRating} onChange={setSangerRating} interactive={true} size="1.2rem" />
            </div>
          </div>
        </div>

        {/* Story Text */}
        <Input 
          label="Cerita Momen Kopi" 
          placeholder="Bagaimana rasa kopinya? Sangernya pas? Suasana warkopnya gimana?..." 
          value={text}
          onChange={(e) => setText(e.target.value)} 
          rows={4} 
          required 
        />

        {/* Photo Upload */}
        <div className="form-group" style={{ marginBottom: 'var(--space-lg)' }}>
          <label className="form-label">Foto Momen <span style={{ fontWeight: 400, textTransform: 'none', letterSpacing: 'normal', color: 'var(--text-muted)' }}>(opsional)</span></label>
          {!photoBase64 ? (
            <div style={{ border: '2px dashed var(--border)', borderRadius: 'var(--radius-md)', padding: '20px', textAlign: 'center', cursor: 'pointer', position: 'relative', backgroundColor: 'rgba(0,0,0,0.1)', transition: 'all 0.2s ease' }}>
              <input type="file" accept="image/*" onChange={handlePhotoChange} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }} />
              <Camera size={22} color="var(--text-muted)" style={{ margin: '0 auto 6px auto', display: 'block' }} />
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                {compressing ? 'Mengompres gambar...' : 'Klik atau seret foto ke sini'}
              </div>
              <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginTop: '3px' }}>
                PNG/JPG (Otomatis dikompres &lt;150KB)
              </div>
            </div>
          ) : (
            <div style={{ position: 'relative', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)' }}>
              <img src={photoBase64} alt="Preview" style={{ width: '100%', maxHeight: '180px', objectFit: 'cover', display: 'block' }} />
              <button type="button" onClick={() => { setPhotoBase64(''); setCompressionMetrics(null); }} style={{
                position: 'absolute', top: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.7)',
                border: 'none', color: 'white', borderRadius: '50%', width: '26px', height: '26px',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px'
              }}>✕</button>
              {compressionMetrics && (
                <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(6,4,3,0.9)', padding: '6px 12px', fontSize: '0.7rem', color: 'var(--text-secondary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <CheckCircle2 size={11} color="var(--success)" /> Terkompresi
                  </span>
                  <span>{compressionMetrics.original} → <strong style={{ color: 'var(--success)' }}>{compressionMetrics.compressed}</strong></span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
          <Button onClick={onCancel} style={{ flex: 1 }}>Batal</Button>
          <Button type="submit" variant="primary" disabled={compressing} style={{ flex: 2 }} icon={<Coffee size={15} />}>
            Posting Diary
          </Button>
        </div>
      </form>

      {styleInjection}
    </div>
  );
}

const styleInjection = (
  <style>{`
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    .spin-animation {
      animation: spin 1s linear infinite;
    }
  `}</style>
);
