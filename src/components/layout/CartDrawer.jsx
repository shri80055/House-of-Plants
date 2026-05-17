import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CartDrawer = () => {
  const { isCartDrawerOpen, closeCartDrawer, cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    closeCartDrawer();
    navigate('/cart');
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCartDrawer}
            className="fixed inset-0 bg-forest-900/40 backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white z-[70] shadow-float flex flex-col"
          >
            <div className="p-6 border-b border-forest-50 flex justify-between items-center bg-white/80 backdrop-blur-md">
              <h2 className="text-xl font-heading font-bold text-forest-900 flex items-center">
                <ShoppingBag size={20} className="mr-2" /> Your Cart
              </h2>
              <button onClick={closeCartDrawer} className="p-2 text-forest-400 hover:text-forest-900 hover:bg-forest-50 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-sage-light/20 rounded-full flex items-center justify-center text-sage mb-4">
                    <ShoppingBag size={32} />
                  </div>
                  <p className="text-forest-600 font-medium">Your cart is empty.</p>
                  <button onClick={closeCartDrawer} className="mt-6 text-sage font-medium hover:text-forest-900">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <AnimatePresence>
                  {cartItems.map(item => (
                    <motion.div 
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="flex gap-4 p-4 bg-offwhite rounded-2xl border border-forest-50"
                    >
                      <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover mix-blend-multiply bg-forest-50" />
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-forest-900 line-clamp-1">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-forest-400 hover:text-red-500 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-forest-900 font-semibold mt-1">${item.price.toFixed(2)}</p>
                        
                        <div className="mt-auto flex items-center justify-between border border-forest-200 rounded-lg px-2 py-1 bg-white w-24">
                          <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-forest-500 hover:text-forest-900"><Minus size={14} /></button>
                          <span className="text-sm font-medium text-forest-900">{item.quantity}</span>
                          <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-forest-500 hover:text-forest-900"><Plus size={14} /></button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-6 border-t border-forest-50 bg-offwhite">
                <div className="flex justify-between items-end mb-6">
                  <span className="text-forest-600 font-medium">Subtotal</span>
                  <span className="text-2xl font-bold text-forest-900">${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-forest-900 text-white py-4 rounded-xl font-medium hover:bg-forest-800 transition-colors shadow-float"
                >
                  View Full Cart
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
