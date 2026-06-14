import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart, getPrice } = useCart();

  useEffect(() => {
    // If the user cleared the search bar, load the initial menu immediately without waiting
    if (searchTerm.trim() === '') {
      fetch('https://dummyjson.com/recipes?limit=50')
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch meals.');
          return res.json();
        })
        .then((data) => {
          setRecipes(data.recipes || []);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
      return; // Stop execution here
    }

    // Debounce processing: Wait for the user to finish typing a search query
    const timer = setTimeout(() => {
      fetch(`https://dummyjson.com/recipes/search?q=${searchTerm}`)
        .then((res) => {
          if (!res.ok) throw new Error('Failed to fetch meals.');
          return res.json();
        })
        .then((data) => {
          setRecipes(data.recipes || []);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }, 400);

    return () => clearTimeout(timer);
  }, [searchTerm]); // Only re-run when the searchTerm changes!

  // Static master categories so they never disappear during a search
  const categories = ['All', 'Pizza', 'Italian', 'Vegetarian', 'Stir-fry', 'Asian', 'Cookies', 'Dessert'];
  
  // Filtering logic based on tags received from the API data stream
  const filteredRecipes = selectedCategory === 'All' 
    ? recipes 
    : recipes.filter(r => r.tags?.some(tag => tag.toLowerCase() === selectedCategory.toLowerCase()));

  if (loading) return <div className="center-screen">Loading meals menu...</div>;
  if (error) return <div className="center-screen" style={{color: 'red'}}>⚠️ Error: {error}</div>;

  return (
    <div>
      <div className="hero-section">
        <h1>Hungry? Order Now!</h1>
        <input
          type="text"
          placeholder="Search food (e.g. Pizza)..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="categories-container">
        {categories.map(cat => (
          <button 
            key={cat} 
            onClick={() => setSelectedCategory(cat)} 
            className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="food-grid">
        {filteredRecipes.length === 0 ? (
          <div className="center-screen" style={{ gridColumn: '1 / -1' }}>
            No food items found matching your selection.
          </div>
        ) : (
          filteredRecipes.map(food => (
            <div key={food.id} className="food-card">
              <Link to={`/food/${food.id}`}>
                <img 
                  src={food.image} 
                  alt={food.name} 
                  onError={(e) => {
                    // Automatically fall back to a placeholder image if the external API image fails
                    e.target.onerror = null; 
                    e.target.src = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&auto=format&fit=crop";
                  }}
                />
              </Link>
              <div className="food-card-body">
                <Link to={`/food/${food.id}`} className="food-title">{food.name}</Link>
                <div className="food-card-footer">
                  <span className="food-price">${getPrice(food)}</span>
                  <button onClick={() => addToCart(food)} className="add-btn">Add to Cart</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}