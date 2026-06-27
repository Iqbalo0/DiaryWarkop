import React from 'react';

export default function Input({
  label,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  error,
  required = false,
  rows, // If provided, renders textarea
  className = '',
  style = {},
  ...props
}) {
  return (
    <div className="form-group" style={{ width: '100%' }}>
      {label && (
        <label className="form-label">
          {label} {required && <span style={{ color: 'var(--error)' }}>*</span>}
        </label>
      )}
      {rows ? (
        <textarea
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`form-input ${className}`}
          rows={rows}
          required={required}
          style={{ resize: 'vertical', ...style }}
          {...props}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className={`form-input ${className}`}
          required={required}
          style={style}
          {...props}
        />
      )}
      {error && (
        <div style={{ fontSize: '0.75rem', color: 'var(--error)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
          ✕ {error}
        </div>
      )}
    </div>
  );
}
