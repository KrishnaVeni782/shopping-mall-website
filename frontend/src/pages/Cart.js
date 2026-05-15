import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { cartItems, removeFromCart, updateQty, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) return (
    <div className="loading" style={{ padding: '80px' }}>
      <p style={{ fontSize: '1.5rem' }}>🛒 Your cart is empty</p>
      <button className="btn btn-primary" style={{ marginTop: '20px' }}
        onClick={() => navigate('/products')}>Continue Shopping</button>
    </div>
  );

  return (
    <div className="container cart-page">
      <h2 className="section-title" style={{ textAlign: 'left' }}>Your Cart ({cartItems.length} items)</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '30px' }}>
        <div>
          {cartItems.map(item => (
            <div key={item._id} className="cart-item">
              <img src={item.image || `https://via.placeholder.com/80?text=${item.name}`} alt={item.name} />
              <div style={{ flex: 1 }}>
                <h3 style={{ fontFamily: 'Poppins', fontSize: '1rem' }}>{item.name}</h3>
                <p style={{ color: '#c0392b', fontWeight: 700, fontSize: '1.1rem' }}>₹{item.price.toLocaleString()}</p>
              </div>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}>−</button>
                <span style={{ fontWeight: 600 }}>{item.qty}</span>
                <button className="qty-btn" onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
              </div>
              <p style={{ fontWeight: 700, minWidth: '80px', textAlign: 'right' }}>
                ₹{(item.price * item.qty).toLocaleString()}
              </p>
              <button onClick={() => removeFromCart(item._id)}
                style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#c0392b' }}>✕</button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)', height: 'fit-content' }}>
          <h3 style={{ fontFamily: 'Playfair Display', marginBottom: '20px' }}>Order Summary</h3>
          {cartItems.map(item => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '0.9rem' }}>
              <span>{item.name} × {item.qty}</span>
              <span>₹{(item.price * item.qty).toLocaleString()}</span>
            </div>
          ))}
          <hr style={{ margin: '15px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.2rem', marginBottom: '20px' }}>
            <span>Total</span>
            <span style={{ color: '#c0392b' }}>₹{totalPrice.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary" style={{ width: '100%', padding: '14px' }}
            onClick={() => navigate('/checkout')}>
            Proceed to Checkout →
          </button>
          <button className="btn btn-outline" style={{ width: '100%', padding: '12px', marginTop: '10px' }}
            onClick={() => navigate('/products')}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
