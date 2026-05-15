import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newProduct, setNewProduct] = useState({ name: '', description: '', price: '', discountPrice: '', category: '', brand: '', stock: '', image: '', isFeatured: false });
  const [newCategory, setNewCategory] = useState('');

  const headers = { Authorization: `Bearer ${user?.token}` };

  useEffect(() => {
    if (!user || user.role !== 'admin') { navigate('/'); return; }
    loadData();
  }, [user]);

  const loadData = async () => {
    const [p, o, c] = await Promise.all([
      axios.get('/api/products'),
      axios.get('/api/orders', { headers }),
      axios.get('/api/categories')
    ]);
    setProducts(p.data);
    setOrders(o.data);
    setCategories(c.data);
  };

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/products', { ...newProduct, price: +newProduct.price, stock: +newProduct.stock }, { headers });
      toast.success('Product added!');
      setNewProduct({ name: '', description: '', price: '', discountPrice: '', category: '', brand: '', stock: '', image: '', isFeatured: false });
      loadData();
    } catch { toast.error('Failed to add product'); }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    await axios.delete(`/api/products/${id}`, { headers });
    toast.success('Deleted!');
    loadData();
  };

  const addCategory = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/categories', { name: newCategory }, { headers });
      toast.success('Category added!');
      setNewCategory('');
      loadData();
    } catch { toast.error('Failed to add category'); }
  };

  const updateStatus = async (id, status) => {
    await axios.put(`/api/orders/${id}/status`, { status }, { headers });
    toast.success('Status updated!');
    loadData();
  };

  const tabStyle = (t) => ({
    padding: '10px 24px', border: 'none', borderRadius: '8px',
    cursor: 'pointer', fontFamily: 'Poppins', fontWeight: 600,
    background: tab === t ? '#c0392b' : '#e0e0e0',
    color: tab === t ? 'white' : '#333'
  });

  return (
    <div className="container" style={{ paddingTop: '30px', paddingBottom: '60px' }}>
      <h2 className="section-title" style={{ textAlign: 'left' }}>⚙️ Admin Dashboard</h2>
      <div style={{ display: 'flex', gap: '10px', marginBottom: '25px' }}>
        {['products', 'orders', 'categories'].map(t => (
          <button key={t} style={tabStyle(t)} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      {tab === 'products' && (
        <div>
          <div style={{ background: 'white', borderRadius: '16px', padding: '25px', marginBottom: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginBottom: '20px' }}>Add New Product</h3>
            <form onSubmit={addProduct}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                {[['name', 'Product Name'], ['brand', 'Brand'], ['price', 'Price (₹)'], ['discountPrice', 'Original Price (₹)'], ['stock', 'Stock'], ['image', 'Image URL']].map(([key, label]) => (
                  <div className="form-group" key={key}>
                    <label>{label}</label>
                    <input type={['price', 'discountPrice', 'stock'].includes(key) ? 'number' : 'text'}
                      value={newProduct[key]}
                      onChange={e => setNewProduct({ ...newProduct, [key]: e.target.value })}
                      placeholder={label} required={['name', 'price', 'stock'].includes(key)} />
                  </div>
                ))}
                <div className="form-group">
                  <label>Category</label>
                  <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} required>
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                  </select>
                </div>
                <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: '10px', paddingTop: '25px' }}>
                  <input type="checkbox" id="feat" checked={newProduct.isFeatured}
                    onChange={e => setNewProduct({ ...newProduct, isFeatured: e.target.checked })}
                    style={{ width: 'auto' }} />
                  <label htmlFor="feat">Featured Product</label>
                </div>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea rows="3" style={{ width: '100%', padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontFamily: 'Poppins' }}
                  value={newProduct.description}
                  onChange={e => setNewProduct({ ...newProduct, description: e.target.value })}
                  placeholder="Product description" required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ padding: '12px 30px' }}>+ Add Product</button>
            </form>
          </div>

          <div style={{ background: 'white', borderRadius: '16px', padding: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
            <h3 style={{ marginBottom: '15px' }}>All Products ({products.length})</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                    {['Name', 'Category', 'Price', 'Stock', 'Featured', 'Action'].map(h => (
                      <th key={h} style={{ padding: '10px', textAlign: 'left', color: '#888' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                      <td style={{ padding: '12px 10px', fontWeight: 600 }}>{p.name}</td>
                      <td style={{ padding: '12px 10px', color: '#888' }}>{p.category?.name}</td>
                      <td style={{ padding: '12px 10px', color: '#c0392b', fontWeight: 700 }}>₹{p.price.toLocaleString()}</td>
                      <td style={{ padding: '12px 10px' }}>{p.stock}</td>
                      <td style={{ padding: '12px 10px' }}>{p.isFeatured ? '✅' : '—'}</td>
                      <td style={{ padding: '12px 10px' }}>
                        <button onClick={() => deleteProduct(p._id)} style={{ background: '#c0392b', color: 'white', border: 'none', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer' }}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ORDERS */}
      {tab === 'orders' && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '15px' }}>All Orders ({orders.length})</h3>
          {orders.map(order => (
            <div key={order._id} style={{ borderBottom: '1px solid #f0f0f0', padding: '15px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontWeight: 600 }}>#{order._id.slice(-8).toUpperCase()} — {order.user?.name}</p>
                <p style={{ color: '#888', fontSize: '0.85rem' }}>
                  {new Date(order.createdAt).toLocaleDateString()} | ₹{order.totalPrice.toLocaleString()} | {order.paymentMethod}
                </p>
                <p style={{ fontSize: '0.8rem', color: '#aaa' }}>{order.shippingAddress?.address}, {order.shippingAddress?.city}</p>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <span className={`status-badge status-${order.status}`}>{order.status}</span>
                <select value={order.status}
                  onChange={e => updateStatus(order._id, e.target.value)}
                  style={{ padding: '6px', borderRadius: '6px', border: '1px solid #ddd', fontFamily: 'Poppins', fontSize: '0.85rem' }}>
                  {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CATEGORIES */}
      {tab === 'categories' && (
        <div style={{ background: 'white', borderRadius: '16px', padding: '25px', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
          <h3 style={{ marginBottom: '20px' }}>Manage Categories</h3>
          <form onSubmit={addCategory} style={{ display: 'flex', gap: '12px', marginBottom: '25px' }}>
            <input type="text" value={newCategory} onChange={e => setNewCategory(e.target.value)}
              placeholder="Category name (e.g. Electronics)" required
              style={{ flex: 1, padding: '12px', border: '1px solid #e0e0e0', borderRadius: '8px', fontFamily: 'Poppins' }} />
            <button type="submit" className="btn btn-primary">+ Add</button>
          </form>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(180px,1fr))', gap: '12px' }}>
            {categories.map(c => (
              <div key={c._id} style={{ background: '#f8f9fa', borderRadius: '10px', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 600 }}>{c.name}</span>
                <button onClick={async () => { await axios.delete(`/api/categories/${c._id}`, { headers }); loadData(); }}
                  style={{ background: 'none', border: 'none', color: '#c0392b', cursor: 'pointer', fontSize: '1.1rem' }}>✕</button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
