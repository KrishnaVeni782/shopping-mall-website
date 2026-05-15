import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`/api/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(() => navigate('/products'));
  }, [id]);

  if (!product) return <div className="loading">Loading...</div>;

  return (
    <div className="container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <button onClick={() => navigate(-1)} className="btn btn-outline" style={{ marginBottom: '25px' }}>
        ← Back
      </button>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
        <div>
          <img
            src={product.image || `https://via.placeholder.com/500x400?text=${product.name}`}
            alt={product.name}
            style={{ width: '100%', borderRadius: '16px', boxShadow: '0 8px 30px rgba(0,0,0,0.12)' }}
          />
        </div>
        <div>
          <p style={{ color: '#888', marginBottom: '5px' }}>{product.category?.name}</p>
          <h1 style={{ fontSize: '1.8rem', marginBottom: '10px' }}>{product.name}</h1>
          <p style={{ color: '#aaa', marginBottom: '15px' }}>Brand: {product.brand || 'N/A'}</p>
          <div className="product-price" style={{ fontSize: '2rem', marginBottom: '15px' }}>
            ₹{product.price.toLocaleString()}
            {product.discountPrice && (
              <del style={{ fontSize: '1.2rem', color: '#aaa', marginLeft: '12px' }}>
                ₹{product.discountPrice.toLocaleString()}
              </del>
            )}
          </div>
          <p style={{ lineHeight: 1.7, color: '#555', marginBottom: '20px' }}>{product.description}</p>
          <p style={{ color: product.stock > 0 ? 'green' : 'red', marginBottom: '20px' }}>
            {product.stock > 0 ? `✓ In Stock (${product.stock} available)` : '✗ Out of Stock'}
          </p>
          {product.stock > 0 && (
            <div style={{ display: 'flex', gap: '15px', alignItems: 'center', marginBottom: '20px' }}>
              <label><strong>Qty:</strong></label>
              <div className="qty-control">
                <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                <span style={{ fontSize: '1.1rem', fontWeight: 600 }}>{qty}</span>
                <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
              </div>
            </div>
          )}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              className="btn btn-primary"
              style={{ flex: 1, padding: '14px' }}
              disabled={product.stock === 0}
              onClick={() => { addToCart(product, qty); toast.success('Added to cart!'); }}>
              🛒 Add to Cart
            </button>
            <button
              className="btn btn-secondary"
              style={{ flex: 1, padding: '14px' }}
              disabled={product.stock === 0}
              onClick={() => { addToCart(product, qty); navigate('/cart'); }}>
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
