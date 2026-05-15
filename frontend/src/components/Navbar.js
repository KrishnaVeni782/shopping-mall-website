import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          CNR Mall
          <span>Vissannapeta, AP</span>
        </Link>
        <div className="nav-links">
          <Link to="/products">Shop</Link>
          <Link to="/cart">
            🛒 Cart
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </Link>
          {user ? (
            <>
              <Link to="/my-orders">My Orders</Link>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <a href="#!" onClick={handleLogout} style={{ color: '#f39c12' }}>Logout</a>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
