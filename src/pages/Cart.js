import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal, getPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="center-screen">
        <h2>Your cart is empty</h2>
        <Link to="/" className="add-btn" style={{display: 'inline-block', marginTop: '16px', textDecoration: 'none'}}>Browse Menu</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{marginBottom: '24px'}}>Your Order Cart</h1>
      <div className="cart-wrapper">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <img src={item.image} alt={item.name} className="cart-item-img" />
              <div>
                <h3>{item.name}</h3>
                <p style={{fontSize: '14px', color: '#64748b'}}>${getPrice(item)} each</p>
              </div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: '24px'}}>
              <div className="quantity-controls">
                <button onClick={() => updateQuantity(item.id, -1)} className="qty-btn">-</button>
                <span className="qty-val">{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, 1)} className="qty-btn">+</button>
              </div>
              <p className="food-price">${getPrice(item) * item.quantity}</p>
              <button onClick={() => removeFromCart(item.id)} style={{color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer'}}>Remove</button>
            </div>
          </div>
        ))}
        <div className="checkout-section">
          <h2>Total Bill: ${cartTotal}</h2>
          <button onClick={() => alert('Order Placed!')} className="checkout-btn">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}