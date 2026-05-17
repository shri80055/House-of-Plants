import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { addOrder } = useOrders();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Mock processing
    setTimeout(() => {
      const newOrder = addOrder({
        items: cartItems,
        total: cartTotal,
        customerEmail: user ? user.email : e.target[0].value,
      });
      setOrderId(newOrder.id);
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (cartItems.length === 0 && !isSuccess) {
    navigate('/cart');
    return null;
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-offwhite flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 rounded-3xl text-center max-w-lg shadow-float"
        >
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
            <CheckCircle size={48} />
          </div>
          <h2 className="text-3xl font-heading font-bold text-forest-900 mb-4">Order Confirmed!</h2>
          <p className="text-forest-600 mb-8">Thank you for your purchase. We'll send you a confirmation email with your order details and tracking information.</p>
          <button 
            onClick={() => navigate('/shop')}
            className="w-full bg-forest-900 text-white py-4 rounded-xl font-medium hover:bg-forest-800 transition-colors"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-offwhite min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <button onClick={() => navigate('/cart')} className="flex items-center text-forest-600 hover:text-forest-900 mb-8 font-medium transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Cart
        </button>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form */}
          <div className="lg:w-2/3 bg-white p-8 rounded-3xl border border-forest-50 shadow-sm">
            <h2 className="text-2xl font-heading font-bold text-forest-900 mb-8">Checkout Details</h2>
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-forest-900">Contact Information</h3>
                <input type="email" required placeholder="Email Address" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
              </div>

              <div className="space-y-4 pt-4 border-t border-forest-50">
                <h3 className="text-lg font-medium text-forest-900">Shipping Address</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required placeholder="First Name" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                  <input type="text" required placeholder="Last Name" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                </div>
                <input type="text" required placeholder="Address" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                <div className="grid grid-cols-3 gap-4">
                  <input type="text" required placeholder="City" className="col-span-1 px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                  <input type="text" required placeholder="State" className="col-span-1 px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                  <input type="text" required placeholder="ZIP Code" className="col-span-1 px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-forest-50">
                <h3 className="text-lg font-medium text-forest-900">Payment (Mock)</h3>
                <div className="bg-offwhite p-4 rounded-xl border border-forest-100 text-sm text-forest-600 mb-4">
                  This is a mock checkout. No real payment information is required or processed.
                </div>
                <input type="text" required placeholder="Card Number (Any)" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" required placeholder="MM/YY" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                  <input type="text" required placeholder="CVC" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                </div>
              </div>
            </form>
          </div>

          {/* Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 rounded-3xl border border-forest-50 sticky top-32 shadow-sm">
              <h3 className="text-xl font-heading font-bold text-forest-900 mb-6">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-forest-50 rounded-lg overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover mix-blend-multiply" />
                      </div>
                      <span className="text-forest-700 font-medium line-clamp-1">{item.name} <span className="text-forest-400">x{item.quantity}</span></span>
                    </div>
                    <span className="text-forest-900 font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="border-t border-forest-100 pt-6 space-y-3 text-sm text-forest-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-forest-900 font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-forest-900 font-medium">Free</span>
                </div>
              </div>

              <div className="border-t border-forest-100 pt-6 mt-6 flex justify-between items-end mb-8">
                <span className="text-lg font-medium text-forest-900">Total</span>
                <span className="text-3xl font-bold text-forest-900">${cartTotal.toFixed(2)}</span>
              </div>

              <button 
                form="checkout-form"
                type="submit"
                disabled={isSubmitting}
                className={`w-full text-white py-4 rounded-xl font-medium transition-all shadow-float ${isSubmitting ? 'bg-forest-700 cursor-not-allowed' : 'bg-forest-900 hover:bg-forest-800'}`}
              >
                {isSubmitting ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
