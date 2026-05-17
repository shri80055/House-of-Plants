import React from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-offwhite px-4">
        <div className="w-24 h-24 bg-sage-light/20 rounded-full flex items-center justify-center text-sage mb-6">
          <ShoppingBag size={40} />
        </div>
        <h2 className="text-3xl font-heading font-bold text-forest-900 mb-4">Your cart is empty</h2>
        <p className="text-forest-600 mb-8 max-w-sm text-center">Looks like you haven't added any plants to your cart yet.</p>
        <Link to="/shop" className="bg-forest-900 text-white px-8 py-4 rounded-full font-medium hover:bg-forest-800 transition-colors shadow-float">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-offwhite min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-12">Your Cart</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="lg:w-2/3 space-y-6">
            {cartItems.map((item) => (
              <motion.div 
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={item.id} 
                className="bg-white p-4 rounded-3xl border border-forest-50 flex flex-col sm:flex-row items-center gap-6 relative"
              >
                <div className="w-full sm:w-32 h-32 bg-forest-50 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                </div>
                
                <div className="flex-grow text-center sm:text-left">
                  <h3 className="text-xl font-heading font-bold text-forest-900 mb-1">{item.name}</h3>
                  <p className="text-forest-500 text-sm mb-4">{item.purpose}</p>
                  <span className="text-lg font-semibold text-forest-900">${item.price.toFixed(2)}</span>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center justify-between border border-forest-200 rounded-xl px-2 py-1 bg-white">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-forest-500 hover:text-forest-900 hover:bg-forest-50 rounded-md transition-colors"
                    >
                      <Minus size={16} />
                    </button>
                    <span className="font-semibold text-forest-900 w-8 text-center text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-forest-500 hover:text-forest-900 hover:bg-forest-50 rounded-md transition-colors"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="w-10 h-10 flex items-center justify-center text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl border border-forest-50 sticky top-32 shadow-sm">
              <h3 className="text-2xl font-heading font-bold text-forest-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6 text-forest-700">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-forest-900">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-medium text-forest-900">Calculated at checkout</span>
                </div>
              </div>

              <div className="border-t border-forest-100 pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="text-lg font-medium text-forest-900">Total</span>
                  <span className="text-3xl font-bold text-forest-900">${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-xs text-forest-500 mt-2 text-right">Taxes and shipping calculated at checkout</p>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-forest-900 text-white py-4 rounded-xl font-medium hover:bg-forest-800 transition-colors shadow-float flex justify-center items-center group"
              >
                Proceed to Checkout <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
