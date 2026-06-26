import React from 'react';

const PizzaCard = ({ pizza, onSelect }) => {
  return (
    <button
      onClick={() => onSelect(pizza)}
      style={{
        background: '#fff',
        border: '2px solid #EDE0D4',
        borderRadius: 16,
        overflow: 'hidden',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
        boxShadow: '0 2px 12px rgba(44,26,14,0.08)',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = '0 12px 32px rgba(192,57,43,0.18)';
        e.currentTarget.style.borderColor = '#C0392B';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 2px 12px rgba(44,26,14,0.08)';
        e.currentTarget.style.borderColor = '#EDE0D4';
      }}
    >
      {/* Pizza image */}
      <div style={{ position: 'relative', width: '100%', paddingTop: '65%', background: '#F9F3EC' }}>
        <img
          src={pizza.strMealThumb}
          alt={pizza.strMeal}
          style={{
            position: 'absolute', top: 0, left: 0,
            width: '100%', height: '100%', objectFit: 'cover',
          }}
          onError={e => { e.target.src = 'https://via.placeholder.com/300x200/F9F3EC/C0392B?text=🍕'; }}
        />
        {/* Origin badge */}
        {pizza.strArea && (
          <span style={{
            position: 'absolute', top: 10, right: 10,
            background: 'rgba(44,26,14,0.82)',
            color: '#F4A621',
            fontFamily: 'Inter',
            fontSize: 11,
            fontWeight: 600,
            padding: '3px 10px',
            borderRadius: 20,
            letterSpacing: '0.05em',
          }}>
            {pizza.strArea}
          </span>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '14px 16px 16px' }}>
        <p style={{
          fontFamily: 'Playfair Display',
          fontSize: 15,
          fontWeight: 700,
          color: '#2C1A0E',
          lineHeight: 1.3,
          marginBottom: 8,
        }}>
          {pizza.strMeal}
        </p>
        <span style={{
          display: 'inline-block',
          background: '#FDF0E8',
          color: '#C0392B',
          fontSize: 11,
          fontWeight: 600,
          padding: '3px 10px',
          borderRadius: 20,
          letterSpacing: '0.04em',
        }}>
          Avaliar agora →
        </span>
      </div>
    </button>
  );
};

export default PizzaCard;
