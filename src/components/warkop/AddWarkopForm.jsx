import React, { useState } from 'react';
import { X, MapPin, Plus } from 'lucide-react';
import { db } from '../../services/db';
import Button from '../ui/Button';
import Input from '../ui/Input';

export default function AddWarkopForm({ coords, onSave, onCancel }) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [description, setDescription] = useState('');
  const [facilities, setFacilities] = useState([]);
  const [menuPackage, setMenuPackage] = useState('traditional');

  const facilityOptions = ['WiFi', '24 Hours', 'AC Room', 'Traditional Brewing', 'Outdoor Area', 'Parking'];

  const handleFacilityToggle = (facility) => {
    if (facilities.includes(facility)) {
      setFacilities(facilities.filter(f => f !== facility));
    } else {
      setFacilities([...facilities, facility]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !address.trim()) {
      alert('Nama dan alamat wajib diisi!');
      return;
    }

    const newWarkop = db.addWarkop({
      name: name.trim(),
      address: address.trim(),
      description: description.trim(),
      latitude: coords.lat,
      longitude: coords.lng,
      facilities,
      menuPackage
    });

    onSave(newWarkop);
  };

  return (
    <div className="slide-in-container" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-lg)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span className="admin-badge">👑 Admin Mode</span>
          </div>
          <h3 style={{ fontSize: '1.1rem', color: '#ffffff' }}>Daftarkan Warkop Baru</h3>
        </div>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}>
          <X size={20} />
        </button>
      </div>

      {/* Coordinate Badge */}
      <div style={{
        background: 'rgba(251, 191, 36, 0.06)',
        border: '1px solid rgba(251, 191, 36, 0.2)',
        borderRadius: 'var(--radius-md)',
        padding: '10px 14px',
        marginBottom: 'var(--space-lg)',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      }}>
        <MapPin size={14} color="var(--accent)" />
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Koordinat terpilih:{' '}
          <code style={{ color: 'var(--accent)', fontWeight: 600 }}>
            {coords.lat.toFixed(5)}, {coords.lng.toFixed(5)}
          </code>
        </span>
      </div>

      <form onSubmit={handleSubmit} style={{ overflowY: 'auto', flex: 1, paddingRight: '4px' }}>
        <Input
          label="Nama Warkop"
          placeholder="Contoh: Warkop Simpang Mesra"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <Input
          label="Alamat Lengkap"
          placeholder="Contoh: Jl. T. Nyak Arief, Banda Aceh"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />

        <Input
          label="Deskripsi"
          placeholder="Ceritakan tentang warkop ini..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
        />

        {/* Menu Package Selection */}
        <div className="form-group">
          <label className="form-label">Pilihan Menu Awal</label>
          <select
            value={menuPackage}
            onChange={(e) => setMenuPackage(e.target.value)}
            className="form-input"
            style={{ backgroundColor: 'var(--bg-input)', cursor: 'pointer', border: '1px solid var(--border)' }}
          >
            <option value="traditional">☕ Kopi Tradisional Saring (Sanger & Kopi Saring)</option>
            <option value="espresso">⚡ Kopi Modern Espresso (Sanger Espresso, Cappuccino)</option>
            <option value="khop">🙃 Kopi Khop Pesisir Barat (Penyajian Gelas Terbalik)</option>
          </select>
        </div>

        <div className="form-group">
          <label className="form-label">Fasilitas Tersedia</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '6px' }}>
            {facilityOptions.map((facility) => {
              const isSelected = facilities.includes(facility);
              return (
                <label
                  key={facility}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    cursor: 'pointer',
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid',
                    borderColor: isSelected ? 'var(--primary)' : 'var(--border)',
                    backgroundColor: isSelected ? 'rgba(217,119,6,0.08)' : 'transparent',
                    transition: 'all 0.15s ease'
                  }}
                  className="facility-checkbox-label"
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => handleFacilityToggle(facility)}
                    style={{ accentColor: 'var(--primary)', cursor: 'pointer' }}
                  />
                  {facility}
                </label>
              );
            })}
          </div>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-xl)', paddingBottom: 'var(--space-md)' }}>
          <Button onClick={onCancel} style={{ flex: 1 }}>Batal</Button>
          <Button type="submit" variant="primary" style={{ flex: 1 }} icon={<Plus size={16} />}>
            Simpan Warkop
          </Button>
        </div>
      </form>
    </div>
  );
}
