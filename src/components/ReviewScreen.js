import React, { useState } from 'react';
import StarRating from '../components/StarRating';

const ReviewScreen = ({ pizza, criteria, ratings, setRating, onSubmit, onBack, allRated }) => {
  const [comment, setComment] = useState('');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)', paddingBottom: 60 }}>
      {/* Top bar */}
      <div style={{
        background: 'var(--crust)', padding: '18px 24px',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <button
          onClick={onBack}
          style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff',
            borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18,
          }}
        >
          ←
        </button>
        <span style={{ fontFamily: 'Inter', color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 600 }}>
          AVALIANDO
        </span>
      </div>

      <div style={{ maxWidth: 640, margin: '0 auto', padding: '32px 24px' }}>

        {/* Pizza header */}
        <div style={{
          display: 'flex', gap: 16, alignItems: 'center',
          background: '#fff', borderRadius: 16, padding: 16,
          boxShadow: '0 2px 12px rgba(44,26,14,0.08)', marginBottom: 28,
        }}>
          <img
            src={pizza.strMealThumb}
            alt={pizza.strMeal}
            style={{ width: 80, height: 80, borderRadius: 12, objectFit: 'cover' }}
            onError={e => { e.target.src = 'https://via.placeholder.com/80/F9F3EC/C0392B?text=🍕'; }}
          />
          <div>
            <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 19, color: 'var(--crust)' }}>
              {pizza.strMeal}
            </h2>
            {pizza.strArea && (
              <p style={{ fontFamily: 'Inter', fontSize: 13, color: '#A08770', marginTop: 4 }}>
                Origem: {pizza.strArea}
              </p>
            )}
          </div>
        </div>

        {/* Criteria list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {criteria.map(c => (
            <div key={c.id} style={{
              background: '#fff', borderRadius: 14, padding: '16px 20px',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              boxShadow: '0 1px 6px rgba(44,26,14,0.06)',
              border: ratings[c.id] ? '2px solid #F4A621' : '2px solid transparent',
              transition: 'border-color 0.2s',
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ fontSize: 20 }}>{c.emoji}</span>
                  <span style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 16, color: 'var(--crust)' }}>
                    {c.label}
                  </span>
                </div>
                <p style={{ fontFamily: 'Inter', fontSize: 12, color: '#A08770', marginTop: 3 }}>
                  {c.tip}
                </p>
              </div>
              <StarRating
                value={ratings[c.id] || 0}
                onChange={(v) => setRating(c.id, v)}
                size={24}
              />
            </div>
          ))}
        </div>

        {/* Comment box */}
        <div style={{ marginTop: 24 }}>
          <label style={{ fontFamily: 'Inter', fontSize: 13, fontWeight: 600, color: 'var(--ash)', display: 'block', marginBottom: 8 }}>
            Comentário (opcional)
          </label>
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder="O que achou dessa pizza?"
            rows={3}
            style={{
              width: '100%', borderRadius: 12, border: '2px solid #EDE0D4',
              padding: 12, fontFamily: 'Inter', fontSize: 14, resize: 'vertical',
              outline: 'none', background: '#fff', color: 'var(--crust)',
            }}
          />
        </div>

        {/* Submit */}
        <button
          onClick={() => onSubmit(comment)}
          disabled={!allRated}
          style={{
            marginTop: 24, width: '100%', padding: '16px',
            background: allRated ? 'var(--sauce)' : '#E3D5C4',
            color: '#fff', border: 'none', borderRadius: 14,
            fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 17,
            cursor: allRated ? 'pointer' : 'not-allowed',
            transition: 'background 0.2s, transform 0.1s',
            boxShadow: allRated ? '0 6px 20px rgba(192,57,43,0.3)' : 'none',
          }}
          onMouseDown={e => { if (allRated) e.currentTarget.style.transform = 'scale(0.98)'; }}
          onMouseUp={e => { e.currentTarget.style.transform = 'scale(1)'; }}
        >
          {allRated ? 'Ver resultado da avaliação 🍕' : 'Avalie todos os critérios'}
        </button>
      </div>
    </div>
  );
};

export default ReviewScreen;
