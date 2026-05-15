import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/products/featured')
      .then(res => { setFeatured(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <div className="hero">
        <div className="container">
          <h1>CNR Shopping Mall</h1>
          <p>Your favourite shopping destination in Vissannapeta</p>
          <p style={{ fontSize: '0.95rem', opacity: 0.7 }}>
            Electronics • Fashion • Groceries • Home & Kitchen
          </p>
          <br />
          <Link to="/products" className="btn btn-secondary">Shop Now →</Link>
        </div>
      </div>

      {/* Categories */}
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-sub">Find everything you need at CNR Mall</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(160px,1fr))', gap: '15px', marginBottom: '40px' }}>
          {['Electronics', 'Fashion', 'Groceries', 'Home & Kitchen', 'Sports', 'Toys'].map(cat => (
            <div key={cat}
              onClick={() => navigate('/products')}
              style={{
                background: 'white',
                borderRadius: '12px',
                padding: '25px 15px',
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
                fontWeight: 600,
                fontSize: '0.95rem',
                transition: 'transform 0.2s'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-3px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'none'}
            >
              <div style={{ fontSize: '2rem', marginBottom: '8px' }}>
                {cat === 'Electronics' ? '📱' : cat === 'Fashion' ? '👗' :
                  cat === 'Groceries' ? '🛒' : cat === 'Home & Kitchen' ? '🏠' :
                    cat === 'Sports' ? '⚽' : '🧸'}
              </div>
              {cat}
            </div>
          ))}
        </div>

        {/* Featured Products */}
        <h2 className="section-title">Featured Products</h2>
        <p className="section-sub">Hand-picked deals just for you</p>

        {loading ? (
          <div className="loading">Loading products...</div>
        ) : featured.length === 0 ? (
          <div className="loading">
            <p>No featured products yet.</p>
            <p style={{ fontSize: '0.9rem', color: '#aaa', marginTop: '10px' }}>
              Add products via Admin panel to see them here.
            </p>
          </div>
        ) : (
          <div className="products-grid">
            {featured.map(product => (
              <div key={product._id} className="product-card"
                onClick={() => navigate(`/products/${product._id}`)}>
                <img
                  src={product.image || `https://via.placeholder.com/300x200?text=${product.name}`}
                  alt={product.name}
                />
                <div className="product-card-body">
                  <h3>{product.name}</h3>
                  <p style={{ color: '#888', fontSize: '0.85rem', margin: '5px 0' }}>
                    {product.category?.name}
                  </p>
                  <div className="product-price">
                    ₹{product.price.toLocaleString()}
                    {product.discountPrice && <del>₹{product.discountPrice.toLocaleString()}</del>}
                  </div>
                  <button className="btn btn-primary"
                    style={{ width: '100%', marginTop: '12px' }}
                    onClick={e => { e.stopPropagation(); addToCart(product); toast.success('Added to cart!'); }}>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Why CNR */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: '20px', margin: '60px 0' }}>
          {[
            { icon: '🚚', title: 'Fast Delivery', desc: 'Same day delivery in Vissannapeta' },
            { icon: '✅', title: 'Quality Guaranteed', desc: 'All products are genuine' },
            { icon: '🔄', title: 'Easy Returns', desc: '7-day hassle-free returns' },
            { icon: '🏷️', title: 'Best Prices', desc: 'Lowest prices guaranteed' }
          ].map(item => (
            <div key={item.title} style={{ background: 'white', borderRadius: '12px', padding: '25px', textAlign: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{item.icon}</div>
              <h3 style={{ fontFamily: 'Poppins', fontSize: '1rem', marginBottom: '5px' }}>{item.title}</h3>
              <p style={{ color: '#888', fontSize: '0.85rem' }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
