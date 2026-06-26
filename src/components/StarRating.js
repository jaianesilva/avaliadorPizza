import React, { useState } from 'react';

const StarRating = ({ value, onChange, size = 32 }) => {
  const [hover, setHover] = useState(0);

  return (
    <div style={{ display: 'flex', gap: 4 }}>
      {[1, 2, 3, 4, 5].map(star => (
        <button
          key={star}
          onClick={() => onChange(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 2,
            fontSize: size,
            lineHeight: 1,
            color: star <= (hover || value) ? '#F4A621' : '#D5C5B5',
            transform: star === (hover || value) ? 'scale(1.2)' : 'scale(1)',
            transition: 'transform 0.15s, color 0.15s',
          }}
          aria-label={`${star} estrelas`}
        >
          ★
        </button>
      ))}
    </div>
  );
};

export default StarRating;
