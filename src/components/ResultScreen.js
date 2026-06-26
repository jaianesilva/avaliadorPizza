import React from 'react';
import ScoreGauge from '../components/ScoreGauge';

const ResultScreen = ({ review, criteria, onHome, onHistory }) => {
  if (!review) return null;
  const { pizza, ratings, score, label, comment } = review;

  return (
    <div style={{
      minHeight: '100vh', background: 'var(--crust)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 24,
    }}>
      <div style={{
        background: '#fff', borderRadius: 24, maxWidth: 460, width: '100%',
        padding: '36px 28px', textAlign: 'center',
        boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
      }}>
        <p style={{ fontFamily: 'Inter', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', color: '#A08770', marginBottom: 14 }}>
          RESULTADO DA AVALIAÇÃO
        </p>

        <img
          src={pizza.strMealThumb}
          alt={pizza.strMeal}
          style={{ width: 100, height: 100, borderRadius: 16, objectFit: 'cover', margin: '0 auto 14px' }}
          onError={e => { e.target.src = 'https://via.placeholder.com/100/F9F3EC/C0392B?text=🍕'; }}
        />
        <h2 style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 20, color: 'var(--crust)', marginBottom: 20 }}>
          {pizza.strMeal}
        </h2>

        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
          <ScoreGauge score={score} label={label} />
        </div>

        {/* Mini breakdown */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
          {criteria.map(c => (
            <div key={c.id} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 16 }}>{c.emoji}</div>
              <div style={{ fontFamily: 'Inter', fontSize: 12, fontWeight: 600, color: 'var(--ash)' }}>
                {ratings[c.id]}/5
              </div>
            </div>
          ))}
        </div>

        {comment && (
          <p style={{
            fontFamily: 'Caveat', fontSize: 18, color: 'var(--ash)',
            background: 'var(--smoke)', borderRadius: 12, padding: '12px 16px',
            marginBottom: 24, fontStyle: 'italic',
          }}>
            "{comment}"
          </p>
        )}

        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={onHome}
            style={{
              flex: 1, padding: '14px', background: 'var(--sauce)', color: '#fff',
              border: 'none', borderRadius: 12, fontFamily: 'Inter', fontWeight: 600,
              fontSize: 14, cursor: 'pointer',
            }}
          >
            Avaliar outra pizza
          </button>
          <button
            onClick={onHistory}
            style={{
              flex: 1, padding: '14px', background: 'var(--smoke)', color: 'var(--crust)',
              border: '2px solid #EDE0D4', borderRadius: 12, fontFamily: 'Inter', fontWeight: 600,
              fontSize: 14, cursor: 'pointer',
            }}
          >
            Ver histórico
          </button>
        </div>
      </div>
    </div>
  );
};

export default ResultScreen;
