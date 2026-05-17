import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);

  useEffect(() => {
    const storedCart = localStorage.getItem('hop_cart');
    const storedWishlist = localStorage.getItem('hop_wishlist');
    if (storedCart) setCartItems(JSON.parse(storedCart));
    if (storedWishlist) setWishlist(JSON.parse(storedWishlist));
  }, []);

  const openCartDrawer = () => setIsCartDrawerOpen(true);
  const closeCartDrawer = () => setIsCartDrawerOpen(false);

  const addToCart = (plant, quantity = 1) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === plant.id);
      let newCart;
      if (existing) {
        newCart = prev.map(item => item.id === plant.id ? { ...item, quantity: item.quantity + quantity } : item);
      } else {
        newCart = [...prev, { ...plant, quantity }];
      }
      localStorage.setItem('hop_cart', JSON.stringify(newCart));
      toast.success(`${plant.name} added to cart!`);
      return newCart;
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prev => {
      const newCart = prev.filter(item => item.id !== id);
      localStorage.setItem('hop_cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const updateQuantity = (id, quantity) => {
    if (quantity < 1) return;
    setCartItems(prev => {
      const newCart = prev.map(item => item.id === id ? { ...item, quantity } : item);
      localStorage.setItem('hop_cart', JSON.stringify(newCart));
      return newCart;
    });
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('hop_cart');
  };

  const toggleWishlist = (plant) => {
    setWishlist(prev => {
      const existing = prev.find(item => item.id === plant.id);
      let newWishlist;
      if (existing) {
        newWishlist = prev.filter(item => item.id !== plant.id);
        toast.success(`${plant.name} removed from wishlist.`);
      } else {
        newWishlist = [...prev, plant];
        toast.success(`${plant.name} added to wishlist!`);
      }
      localStorage.setItem('hop_wishlist', JSON.stringify(newWishlist));
      return newWishlist;
    });
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider value={{ 
      cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount,
      wishlist, toggleWishlist, isCartDrawerOpen, openCartDrawer, closeCartDrawer
    }}>
      {children}
    </CartContext.Provider>
  );
};
