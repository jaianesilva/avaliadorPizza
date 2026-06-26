import React from 'react';

const HistoryScreen = ({ reviews, onHome }) => {
  const avg = reviews.length
    ? Math.round(reviews.reduce((s, r) => s + r.score, 0) / reviews.length)
    : 0;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>
      <header style={{
        background: 'var(--crust)', padding: '28px 24px',
        display: 'flex', alignItems: 'center', gap: 14,
      }}>
        <button
          onClick={onHome}
          style={{
            background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff',
            borderRadius: '50%', width: 36, height: 36, cursor: 'pointer', fontSize: 18,
          }}
        >
          ←
        </button>
        <div>
          <h1 style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 22, color: '#fff' }}>
            Histórico de Avaliações
          </h1>
          <p style={{ fontFamily: 'Inter', fontSize: 13, color: 'rgba(255,255,255,0.6)' }}>
            {reviews.length} avaliações · média {avg}/100
          </p>
        </div>
      </header>

      <main style={{ maxWidth: 720, margin: '0 auto', padding: '24px 24px 60px' }}>
        {reviews.length === 0 ? (
          <p style={{ textAlign: 'center', fontFamily: 'Caveat', fontSize: 22, color: 'var(--ash)', marginTop: 60 }}>
            Nenhuma avaliação ainda. Vá experimentar uma pizza! 🍕
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {reviews.map(r => (
              <div key={r.id} style={{
                background: '#fff', borderRadius: 16, padding: 16,
                display: 'flex', gap: 14, alignItems: 'center',
                boxShadow: '0 2px 10px rgba(44,26,14,0.07)',
                borderLeft: `5px solid ${r.label.color}`,
              }}>
                <img
                  src={r.pizza.strMealThumb}
                  alt={r.pizza.strMeal}
                  style={{ width: 60, height: 60, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }}
                  onError={e => { e.target.src = 'https://via.placeholder.com/60/F9F3EC/C0392B?text=🍕'; }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontFamily: 'Playfair Display', fontWeight: 700, fontSize: 15, color: 'var(--crust)' }}>
                    {r.pizza.strMeal}
                  </p>
                  <p style={{ fontFamily: 'Inter', fontSize: 12, color: '#A08770', marginTop: 2 }}>
                    {r.date} · {r.label.text}
                  </p>
                </div>
                <div style={{
                  fontFamily: 'Playfair Display', fontWeight: 900, fontSize: 22,
                  color: r.label.color, flexShrink: 0,
                }}>
                  {r.score}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default HistoryScreen;
