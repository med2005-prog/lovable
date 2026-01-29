import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Initialize from localStorage
  const [items, setItems] = useState(() => {
    try {
      const savedItems = localStorage.getItem('cartItems');
      return savedItems ? JSON.parse(savedItems) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });
  const [isAnimating, setIsAnimating] = useState(false);

  // Save to localStorage whenever items change
  React.useEffect(() => {
    try {
      localStorage.setItem('cartItems', JSON.stringify(items));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [items]);

  // Add item to cart (for now we treat it as adding to a history of orders since it's direct buy, 
  // OR we can just use it as a counter).
  // Let's implement a generic "addItem" that we can use.
  const addToCart = (product) => {
    setItems(prev => [...prev, product]);
    
    // Trigger animation
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 600);
  };
  const clearCart = () => {
    setItems([]);
  };

  const removeFromCart = (indexToRemove) => {
    setItems(prevItems => prevItems.filter((_, index) => index !== indexToRemove));
  };

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, cartCount: items.length, isAnimating, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
