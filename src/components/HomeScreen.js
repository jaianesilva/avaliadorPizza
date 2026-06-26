import React from 'react';
import PizzaCard from '../components/PizzaCard';

const HomeScreen = ({ pizzas, loading, onSelect, onHistory, reviewCount }) => {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--cream)' }}>

      {/* Hero header */}
      <header style={{
        background: 'var(--crust)',
        padding: '40px 24px 36px',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -40, left: -40,
          width: 180, height: 180, borderRadius: '50%',
          background: 'rgba(192,57,43,0.25)',
        }} />
        <div style={{
          position: 'absolute', bottom: -50, right: -30,
          width: 220, height: 220, borderRadius: '50%',
          background: 'rgba(244,166,33,0.15)',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 52, marginBottom: 10 }}>🍕</div>
          <h1 style={{
            fontFamily: 'Playfair Display',
            fontWeight: 900,
            fontSize: 'clamp(28px, 6vw, 44px)',
            color: '#fff',
            letterSpacing: '-0.02em',
            marginBottom: 8,
          }}>
            Simulador de Avaliação
          </h1>
          <p style={{
            fontFamily: 'Caveat',
            fontSize: 22,
            color: 'var(--cheese)',
            marginBottom: 24,
          }}>
            Critique como um verdadeiro pizzaiolo
          </p>

          {/* Stats bar */}
          <div style={{
            display: 'inline-flex', gap: 32,
            background: 'rgba(255,255,255,0.08)',
            borderRadius: 40, padding: '10px 28px',
            border: '1px solid rgba(255,255,255,0.12)',
          }}>
            {[
              { n: pizzas.length, label: 'pizzas' },
              { n: reviewCount, label: 'avaliações' },
              { n: 5, label: 'critérios' },
            ].map(({ n, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: 'Playfair Display', fontSize: 22, fontWeight: 700, color: '#F4A621' }}>{n}</div>
                <div style={{ fontFamily: 'Inter', fontSize: 11, color: 'rgba(255,255,255,0.6)', marginTop: -2 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Toolbar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 24px 8px', maxWidth: 1100, margin: '0 auto',
      }}>
        <h2 style={{ fontFamily: 'Playfair Display', fontSize: 20, fontWeight: 700, color: 'var(--crust)' }}>
          Escolha uma pizza
        </h2>
        {reviewCount > 0 && (
          <button
            onClick={onHistory}
            style={{
              background: 'var(--crust)', color: '#F4A621',
              border: 'none', borderRadius: 30, padding: '8px 20px',
              fontFamily: 'Inter', fontWeight: 600, fontSize: 13,
              cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6,
            }}
          >
            📋 Histórico ({reviewCount})
          </button>
        )}
      </div>

      {/* Grid */}
      <main style={{ maxWidth: 1100, margin: '0 auto', padding: '12px 24px 60px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: 48, animation: 'spin 2s linear infinite', display: 'inline-block' }}>🍕</div>
            <p style={{ fontFamily: 'Caveat', fontSize: 22, color: 'var(--ash)', marginTop: 16 }}>
              Carregando o cardápio...
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))',
            gap: 20,
          }}>
            {pizzas.map(pizza => (
              <PizzaCard key={pizza.idMeal} pizza={pizza} onSelect={onSelect} />
            ))}
          </div>
        )}
      </main>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default HomeScreen;
