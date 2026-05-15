import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { toast } from 'react-toastify';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('/api/categories').then(res => setCategories(res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (selectedCat) params.category = selectedCat;
    if (search) params.search = search;
    axios.get('/api/products', { params })
      .then(res => { setProducts(res.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [selectedCat, search]);

  return (
    <div className="container" style={{ paddingTop: '30px', paddingBottom: '40px' }}>
      <h2 className="section-title" style={{ textAlign: 'left' }}>All Products</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="🔍 Search products..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        style={{
          width: '100%', padding: '12px 18px', borderRadius: '50px',
          border: '2px solid #e0e0e0', fontSize: '1rem', marginBottom: '15px',
          fontFamily: 'Poppins', outline: 'none'
        }}
      />

      {/* Category Filter */}
      <div className="categories-bar">
        <button className={`cat-btn ${!selectedCat ? 'active' : ''}`} onClick={() => setSelectedCat('')}>All</button>
        {categories.map(cat => (
          <button key={cat._id}
            className={`cat-btn ${selectedCat === cat._id ? 'active' : ''}`}
            onClick={() => setSelectedCat(cat._id)}>
            {cat.name}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : products.length === 0 ? (
        <div className="loading">No products found. Try a different search.</div>
      ) : (
        <div className="products-grid">
          {products.map(product => (
            <div key={product._id} className="product-card"
              onClick={() => navigate(`/products/${product._id}`)}>
              <img
                src={product.image || `https://via.placeholder.com/300x200?text=${product.name}`}
                alt={product.name}
              />
              <div className="product-card-body">
                <h3>{product.name}</h3>
                <p style={{ color: '#888', fontSize: '0.85rem', margin: '4px 0' }}>{product.brand}</p>
                <p style={{ color: '#bbb', fontSize: '0.8rem', margin: '0 0 6px' }}>{product.category?.name}</p>
                <div className="product-price">
                  ₹{product.price.toLocaleString()}
                  {product.discountPrice && <del>₹{product.discountPrice.toLocaleString()}</del>}
                </div>
                <p style={{ color: product.stock > 0 ? 'green' : 'red', fontSize: '0.8rem', margin: '5px 0' }}>
                  {product.stock > 0 ? `✓ In Stock (${product.stock})` : '✗ Out of Stock'}
                </p>
                <button className="btn btn-primary"
                  style={{ width: '100%', marginTop: '10px' }}
                  disabled={product.stock === 0}
                  onClick={e => { e.stopPropagation(); addToCart(product); toast.success('Added to cart!'); }}>
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;
