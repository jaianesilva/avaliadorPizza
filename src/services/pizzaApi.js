import axios from 'axios';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

// Busca receitas de pizza na API gratuita TheMealDB
export const fetchPizzaRecipes = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/search.php?s=pizza`);
    return response.data.meals || [];
  } catch (error) {
    console.error('Erro ao buscar receitas:', error);
    return [];
  }
};

// Busca detalhes de uma receita por ID
export const fetchMealById = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/lookup.php?i=${id}`);
    return response.data.meals?.[0] || null;
  } catch (error) {
    console.error('Erro ao buscar detalhes:', error);
    return null;
  }
};

// Busca uma pizza aleatória
export const fetchRandomPizza = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/random.php`);
    return response.data.meals?.[0] || null;
  } catch (error) {
    console.error('Erro ao buscar pizza aleatória:', error);
    return null;
  }
};

// Fetch países para trivia de origens
export const fetchCountries = async () => {
  try {
    const response = await axios.get('https://restcountries.com/v3.1/alpha?codes=it,br,us,ar,fr,jp');
    return response.data;
  } catch {
    return [];
  }
};
