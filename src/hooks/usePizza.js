import { useState, useEffect, useCallback } from 'react';
import { fetchPizzaRecipes } from '../services/pizzaApi';

const CRITERIA = [
  { id: 'massa',      label: 'Massa',      emoji: '🍞', tip: 'Crocância e leveza da borda' },
  { id: 'molho',      label: 'Molho',      emoji: '🍅', tip: 'Acidez, tempero e cobertura' },
  { id: 'queijo',     label: 'Queijo',     emoji: '🧀', tip: 'Derretimento e sabor' },
  { id: 'ingredientes', label: 'Ingredientes', emoji: '🌿', tip: 'Frescor e harmonia' },
  { id: 'visual',     label: 'Visual',     emoji: '👁️', tip: 'Apresentação e cor' },
];

export const usePizza = () => {
  const [pizzas, setPizzas] = useState([]);
  const [currentPizza, setCurrentPizza] = useState(null);
  const [ratings, setRatings] = useState({});
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [step, setStep] = useState('home'); // home | avaliando | resultado | historico

  // Carrega pizzas da API na inicialização
  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await fetchPizzaRecipes();
      // Adiciona pizzas brasileiras fictícias para enriquecer
      const extras = [
        {
          idMeal: 'br001',
          strMeal: 'Pizza Brasileira de Frango com Catupiry',
          strCategory: 'Pizza',
          strArea: 'Brazilian',
          strMealThumb: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
          strInstructions: 'Prepare a massa, cubra com molho de tomate, adicione frango desfiado e catupiry.',
          strTags: 'Pizza,Chicken,Brazilian',
        },
        {
          idMeal: 'br002',
          strMeal: 'Pizza de Palmito com Mussarela',
          strCategory: 'Pizza',
          strArea: 'Brazilian',
          strMealThumb: 'https://www.themealdb.com/images/media/meals/wvpsxx1468256321.jpg',
          strInstructions: 'Massa fina, molho, palmito fatiado, mussarela ralada e orégano.',
          strTags: 'Pizza,Vegetarian,Brazilian',
        },
        {
          idMeal: 'br003',
          strMeal: 'Pizza Napolitana Clássica',
          strCategory: 'Pizza',
          strArea: 'Italian',
          strMealThumb: 'https://www.themealdb.com/images/media/meals/x0lk931587671540.jpg',
          strInstructions: 'Massa fina, tomate, mussarela de búfala, manjericão fresco.',
          strTags: 'Pizza,Italian,Classic',
        },
      ];
      setPizzas([...(data.slice(0, 6)), ...extras]);
      setLoading(false);
    };
    load();
  }, []);

  const startReview = useCallback((pizza) => {
    setCurrentPizza(pizza);
    setRatings({});
    setStep('avaliando');
  }, []);

  const setRating = useCallback((criteriaId, value) => {
    setRatings(prev => ({ ...prev, [criteriaId]: value }));
  }, []);

  const calcScore = useCallback((ratingMap) => {
    const vals = CRITERIA.map(c => ratingMap[c.id] || 0);
    const sum = vals.reduce((a, b) => a + b, 0);
    return Math.round((sum / (CRITERIA.length * 5)) * 100);
  }, []);

  const getLabel = (score) => {
    if (score >= 90) return { text: '🏆 Obra-prima!', color: '#27AE60' };
    if (score >= 75) return { text: '🌟 Excelente', color: '#2980B9' };
    if (score >= 60) return { text: '👍 Boa pedida', color: '#8E44AD' };
    if (score >= 40) return { text: '😐 Razoável', color: '#E67E22' };
    return { text: '😬 Decepcionante', color: '#C0392B' };
  };

  const submitReview = useCallback((comment) => {
    const score = calcScore(ratings);
    const newReview = {
      id: Date.now(),
      pizza: currentPizza,
      ratings: { ...ratings },
      score,
      label: getLabel(score),
      comment,
      date: new Date().toLocaleDateString('pt-BR'),
    };
    setReviews(prev => [newReview, ...prev]);
    setStep('resultado');
  }, [ratings, currentPizza, calcScore]);

  const goHome = useCallback(() => setStep('home'), []);
  const goHistory = useCallback(() => setStep('historico'), []);

  const allRated = CRITERIA.every(c => ratings[c.id] > 0);

  return {
    pizzas, currentPizza, ratings, reviews,
    loading, step, CRITERIA,
    startReview, setRating, submitReview,
    goHome, goHistory, allRated, calcScore, getLabel,
  };
};
