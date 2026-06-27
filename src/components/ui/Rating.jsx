import React, { useState } from 'react';

export default function Rating({
  type = 'coffee',
  value = 5,
  onChange,
  max = 5,
  interactive = false,
  size = '1.2rem'
}) {
  const [hoverValue, setHoverValue] = useState(null);

  const getIcon = () => {
    return type === 'coffee' ? '☕' : '★';
  };

  const renderIcon = (index) => {
    const currentValue = hoverValue !== null ? hoverValue : value;
    const isLit = index <= currentValue;
    
    // For read-only coffee, support half beans (rating % 1 >= 0.4)
    let opacity = 1;
    let color = '#2c2420'; // Off color
    
    if (isLit) {
      color = type === 'coffee' ? 'var(--accent)' : '#fbbf24';
    } else if (!interactive && type === 'coffee' && index === Math.floor(value) + 1 && (value % 1 >= 0.4)) {
      color = 'var(--accent)';
      opacity = 0.55; // Half bean effect
    }

    const iconStyle = {
      fontSize: size,
      color: color,
      opacity: opacity,
      transition: 'transform 0.1s ease, color 0.15s ease',
      background: 'none',
      border: 'none',
      cursor: interactive ? 'pointer' : 'default',
      padding: '0 2px',
      display: 'inline-block'
    };

    if (interactive) {
      return (
        <button
          key={index}
          type="button"
          onClick={() => onChange && onChange(index)}
          onMouseEnter={() => setHoverValue(index)}
          onMouseLeave={() => setHoverValue(null)}
          style={iconStyle}
          className="rating-icon-btn"
        >
          {getIcon()}
        </button>
      );
    }

    return (
      <span key={index} style={iconStyle}>
        {getIcon()}
      </span>
    );
  };

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center' }}>
      {Array.from({ length: max }, (_, i) => renderIcon(i + 1))}
      
      {interactive && (
        <style>{`
          .rating-icon-btn:hover {
            transform: scale(1.3);
          }
        `}</style>
      )}
    </div>
  );
}
