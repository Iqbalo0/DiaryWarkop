import React from 'react';

export default function Button({
  children,
  variant = 'secondary',
  className = '',
  disabled = false,
  type = 'button',
  onClick,
  icon,
  ...props
}) {
  const btnClass = variant === 'icon' ? 'btn btn-secondary btn-icon' : `btn btn-${variant}`;
  
  return (
    <button
      type={type}
      className={`${btnClass} ${className}`}
      disabled={disabled}
      onClick={onClick}
      style={{ cursor: disabled ? 'not-allowed' : 'pointer' }}
      {...props}
    >
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{icon}</span>}
      {children}
    </button>
  );
}
