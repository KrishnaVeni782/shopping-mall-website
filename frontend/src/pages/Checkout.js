import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Checkout = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ address: '', city: 'Vissannapeta', phone: '' });
  const [loading, setLoading] = useState(false);

  if (!user) { navigate('/login'); return null; }
  if (cartItems.length === 0) { navigate('/cart'); return null; }

  const handleOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/orders',
        {
          orderItems: cartItems.map(i => ({ product: i._id, name: i.name, qty: i.qty, price: i.price, image: i.image })),
          shippingAddress: address,
          totalPrice,
          paymentMethod: 'COD'
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );
      clearCart();
      toast.success('🎉 Order placed successfully!');
      navigate('/my-orders');
    } catch (err) {
      toast.error('Failed to place order. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <h2 className="section-title" style={{ textAlign: 'left' }}>Checkout</h2>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '30px' }}>
        <div style={{ background: 'white', borderRadius: '16px', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '20px' }}>Shipping Details</h3>
          <form onSubmit={handleOrder}>
            <div className="form-group">
              <label>Full Address</label>
              <textarea rows="3" style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontFamily: 'Poppins' }}
                value={address.address} onChange={e => setAddress({ ...address, address: e.target.value })}
                placeholder="House No, Street, Village" required />
            </div>
            <div className="form-group">
              <label>City</label>
              <input type="text" value={address.city}
                onChange={e => setAddress({ ...address, city: e.target.value })} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" value={address.phone}
                onChange={e => setAddress({ ...address, phone: e.target.value })}
                placeholder="+91 98765 43210" required />
            </div>
            <div style={{ background: '#f8f9fa', padding: '15px', borderRadius: '10px', marginBottom: '20px' }}>
              <strong>💰 Payment Method: Cash on Delivery (COD)</strong>
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }} disabled={loading}>
              {loading ? 'Placing Order...' : `Place Order • ₹${totalPrice.toLocaleString()}`}
            </button>
          </form>
        </div>

        <div style={{ background: 'white', borderRadius: '16px', padding: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)', height: 'fit-content' }}>
          <h3 style={{ marginBottom: '20px' }}>Order Summary</h3>
          {cartItems.map(item => (
            <div key={item._id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '0.9rem' }}>
              <span>{item.name} × {item.qty}</span>
              <span>₹{(item.price * item.qty).toLocaleString()}</span>
            </div>
          ))}
          <hr style={{ margin: '15px 0' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1.1rem' }}>
            <span>Total</span>
            <span style={{ color: '#c0392b' }}>₹{totalPrice.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
