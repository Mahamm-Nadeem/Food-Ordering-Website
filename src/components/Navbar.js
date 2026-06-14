import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">🍕 CravingFast</Link>
        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/cart" className="cart-icon-wrapper">
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </NavLink>
        </div>
      </div>
    </nav>
  );
}