import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    axios.get('/api/orders/myorders', { headers: { Authorization: `Bearer ${user.token}` } })
      .then(res => { setOrders(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [user]);

  if (loading) return <div className="loading">Loading orders...</div>;

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <h2 className="section-title" style={{ textAlign: 'left' }}>My Orders</h2>
      {orders.length === 0 ? (
        <div className="loading">
          <p>No orders yet.</p>
          <button className="btn btn-primary" style={{ marginTop: '15px' }} onClick={() => navigate('/products')}>
            Start Shopping
          </button>
        </div>
      ) : (
        orders.map(order => (
          <div key={order._id} className="order-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.9rem' }}>Order ID: #{order._id.slice(-8).toUpperCase()}</p>
                <p style={{ color: '#888', fontSize: '0.8rem' }}>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              </div>
              <span className={`status-badge status-${order.status}`}>{order.status}</span>
            </div>
            <div style={{ borderTop: '1px solid #f0f0f0', paddingTop: '15px' }}>
              {order.orderItems.map((item, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.9rem' }}>
                  <span>{item.name} × {item.qty}</span>
                  <span>₹{(item.price * item.qty).toLocaleString()}</span>
                </div>
              ))}
              <hr style={{ margin: '10px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                <span>Total</span>
                <span style={{ color: '#c0392b' }}>₹{order.totalPrice.toLocaleString()}</span>
              </div>
              <p style={{ marginTop: '8px', fontSize: '0.85rem', color: '#888' }}>
                📦 {order.shippingAddress.address}, {order.shippingAddress.city}
              </p>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MyOrders;
