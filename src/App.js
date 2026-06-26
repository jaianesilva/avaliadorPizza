import React from 'react';
import { usePizza } from './hooks/usePizza';
import HomeScreen from './components/HomeScreen';
import ReviewScreen from './components/ReviewScreen';
import ResultScreen from './components/ResultScreen';
import HistoryScreen from './components/HistoryScreen';

function App() {
  const {
    pizzas, currentPizza, ratings, reviews,
    loading, step, CRITERIA,
    startReview, setRating, submitReview,
    goHome, goHistory, allRated,
  } = usePizza();

  if (step === 'avaliando' && currentPizza) {
    return (
      <ReviewScreen
        pizza={currentPizza}
        criteria={CRITERIA}
        ratings={ratings}
        setRating={setRating}
        onSubmit={submitReview}
        onBack={goHome}
        allRated={allRated}
      />
    );
  }

  if (step === 'resultado' && reviews[0]) {
    return (
      <ResultScreen
        review={reviews[0]}
        criteria={CRITERIA}
        onHome={goHome}
        onHistory={goHistory}
      />
    );
  }

  if (step === 'historico') {
    return <HistoryScreen reviews={reviews} onHome={goHome} />;
  }

  return (
    <HomeScreen
      pizzas={pizzas}
      loading={loading}
      onSelect={startReview}
      onHistory={goHistory}
      reviewCount={reviews.length}
    />
  );
}

export default App;
