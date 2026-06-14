import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function FoodDetail() {
  const { id } = useParams();
  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart, getPrice } = useCart();

  useEffect(() => {
    fetch(`https://dummyjson.com/recipes/${id}`)
      .then(res => res.json())
      .then(data => { setFood(data); setLoading(false); });
  }, [id]);

  if (loading) return <div className="center-screen">Loading details...</div>;

  return (
    <div>
      <Link to="/" className="back-link">← Back to Menu</Link>
      <div className="detail-container">
        <img src={food.image} alt={food.name} className="detail-img" />
        <div className="detail-info">
          <h1>{food.name}</h1>
          <p className="detail-price">${getPrice(food)}</p>
          <div className="detail-meta">
            <p><strong>Cuisine:</strong> {food.cuisine}</p>
            <p style={{marginTop: '8px'}}><strong>Ingredients:</strong> {food.ingredients?.join(', ')}</p>
          </div>
          <button onClick={() => addToCart(food)} className="add-btn" style={{width: '100%', padding: '12px'}}>
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
}