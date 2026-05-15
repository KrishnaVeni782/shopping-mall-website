import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const stored = localStorage.getItem('cnrCart');
    if (stored) setCartItems(JSON.parse(stored));
  }, []);

  const saveCart = (items) => {
    setCartItems(items);
    localStorage.setItem('cnrCart', JSON.stringify(items));
  };

  const addToCart = (product, qty = 1) => {
    const exists = cartItems.find(item => item._id === product._id);
    if (exists) {
      saveCart(cartItems.map(item =>
        item._id === product._id ? { ...item, qty: item.qty + qty } : item
      ));
    } else {
      saveCart([...cartItems, { ...product, qty }]);
    }
  };

  const removeFromCart = (id) => {
    saveCart(cartItems.filter(item => item._id !== id));
  };

  const updateQty = (id, qty) => {
    saveCart(cartItems.map(item => item._id === id ? { ...item, qty } : item));
  };

  const clearCart = () => saveCart([]);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQty, clearCart, totalPrice, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
