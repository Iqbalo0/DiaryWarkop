import React from 'react';

export default function Modal({
  isOpen,
  onClose,
  children,
  maxWidth = '380px',
  shaking = false,
  ...props
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fade-in"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'var(--space-lg)'
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && onClose) onClose();
      }}
      {...props}
    >
      <div
        className="scale-in"
        style={{
          background: 'linear-gradient(145deg, rgba(17,14,12,0.98), rgba(10,8,7,0.98))',
          border: '1px solid rgba(217,119,6,0.25)',
          borderRadius: '24px',
          padding: '36px',
          width: '100%',
          maxWidth: maxWidth,
          boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 40px rgba(217,119,6,0.1)',
          animation: shaking ? 'shake 0.4s ease' : 'none'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: scale(1) translateX(0); }
          20% { transform: scale(1) translateX(-8px); }
          40% { transform: scale(1) translateX(8px); }
          60% { transform: scale(1) translateX(-5px); }
          80% { transform: scale(1) translateX(5px); }
        }
      `}</style>
    </div>
  );
}
