import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Package, Truck, CheckCircle, Clock, MapPin, ArrowRight, AlertCircle } from 'lucide-react';
import { useOrders } from '../context/OrderContext';
import { Link } from 'react-router-dom';

const statusSteps = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];

const statusMeta = {
  Processing:        { color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', icon: <Clock size={16} /> },
  Shipped:           { color: 'text-blue-600',   bg: 'bg-blue-50',   border: 'border-blue-200',   icon: <Truck size={16} /> },
  'Out for Delivery':{ color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', icon: <MapPin size={16} /> },
  Delivered:         { color: 'text-green-600',  bg: 'bg-green-50',  border: 'border-green-200',  icon: <CheckCircle size={16} /> },
  Cancelled:         { color: 'text-red-600',    bg: 'bg-red-50',    border: 'border-red-200',    icon: <AlertCircle size={16} /> },
};

const TrackOrder = () => {
  const { orders } = useOrders();
  const [inputId, setInputId] = useState('');
  const [searched, setSearched] = useState(false);
  const [foundOrder, setFoundOrder] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = inputId.trim().toUpperCase();
    const match = orders.find(o => o.id.toUpperCase() === trimmed);
    setFoundOrder(match || null);
    setSearched(true);
  };

  const getStepIndex = (status) => {
    const idx = statusSteps.indexOf(status);
    return idx === -1 ? 0 : idx;
  };

  const meta = foundOrder ? (statusMeta[foundOrder.status] || statusMeta['Processing']) : null;

  return (
    <div className="bg-offwhite min-h-screen pb-24">
      {/* Header */}
      <div className="bg-forest-900 text-white pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-light/20 rounded-l-full blur-3xl" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-sage-light font-medium text-sm uppercase tracking-widest mb-4">Order Tracking</p>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Track Your Order</h1>
            <p className="text-forest-100 text-lg">Enter your order ID to see the latest status of your delivery.</p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-2xl mt-12">

        {/* Search form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSearch}
          className="bg-white p-6 rounded-3xl border border-forest-50 shadow-sm mb-8"
        >
          <label className="block text-sm font-medium text-forest-800 mb-2">Order ID</label>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
              <input
                type="text"
                value={inputId}
                onChange={e => setInputId(e.target.value)}
                placeholder="e.g. ORD-482910"
                className="w-full pl-12 pr-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage text-sm"
              />
            </div>
            <button
              type="submit"
              className="bg-forest-900 hover:bg-forest-800 text-white px-6 py-3 rounded-xl font-medium text-sm transition-colors flex items-center gap-2 whitespace-nowrap"
            >
              Track <ArrowRight size={16} />
            </button>
          </div>
          <p className="text-xs text-forest-400 mt-3">
            You can find your order ID in the order confirmation email, or in your{' '}
            <Link to="/profile" className="text-sage hover:text-forest-900 font-medium underline">profile page</Link>.
          </p>
        </motion.form>

        {/* Results */}
        <AnimatePresence mode="wait">
          {searched && (
            <motion.div
              key={foundOrder?.id || 'not-found'}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {!foundOrder ? (
                /* Not found */
                <div className="bg-white rounded-3xl border border-forest-50 shadow-sm p-10 text-center">
                  <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-400 mx-auto mb-4">
                    <AlertCircle size={28} />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-forest-900 mb-2">Order Not Found</h3>
                  <p className="text-forest-600 text-sm max-w-sm mx-auto">
                    We couldn't find an order matching <strong className="text-forest-900">"{inputId}"</strong>. Double-check your order ID and try again.
                  </p>
                </div>
              ) : (
                /* Found */
                <div className="space-y-6">

                  {/* Status card */}
                  <div className="bg-white rounded-3xl border border-forest-50 shadow-sm p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div>
                        <p className="text-xs text-forest-400 font-medium mb-1">Order ID</p>
                        <h3 className="text-xl font-heading font-bold text-forest-900">{foundOrder.id}</h3>
                        <p className="text-sm text-forest-500 mt-1">
                          Placed on {new Date(foundOrder.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </p>
                      </div>
                      <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-semibold ${meta.color} ${meta.bg} ${meta.border}`}>
                        {meta.icon} {foundOrder.status}
                      </div>
                    </div>

                    {/* Progress stepper — only if not cancelled */}
                    {foundOrder.status !== 'Cancelled' && (
                      <div className="mb-2">
                        <div className="relative flex items-center justify-between">
                          {/* Track line */}
                          <div className="absolute top-4 left-4 right-4 h-0.5 bg-forest-100 z-0" />
                          <div
                            className="absolute top-4 left-4 h-0.5 bg-sage z-0 transition-all duration-700"
                            style={{ width: `${(getStepIndex(foundOrder.status) / (statusSteps.length - 1)) * (100 - 8)}%` }}
                          />

                          {statusSteps.map((step, i) => {
                            const done = i <= getStepIndex(foundOrder.status);
                            return (
                              <div key={step} className="flex flex-col items-center z-10 flex-1">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-colors ${done ? 'bg-sage border-sage text-white' : 'bg-white border-forest-200 text-forest-300'}`}>
                                  {done ? <CheckCircle size={14} /> : <span className="text-xs font-bold">{i + 1}</span>}
                                </div>
                                <span className={`text-[10px] font-medium mt-2 text-center leading-tight max-w-[60px] ${done ? 'text-sage-dark' : 'text-forest-400'}`}>
                                  {step}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Items */}
                  <div className="bg-white rounded-3xl border border-forest-50 shadow-sm p-6">
                    <h4 className="font-heading font-bold text-forest-900 mb-4 flex items-center gap-2">
                      <Package size={16} className="text-sage" /> Items in this Order
                    </h4>
                    <div className="space-y-4">
                      {foundOrder.items.map((item, i) => (
                        <div key={i} className="flex items-center gap-4 p-3 bg-offwhite rounded-xl">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-lg object-cover bg-forest-50"
                          />
                          <div className="flex-1">
                            <p className="font-medium text-forest-900 text-sm">{item.name}</p>
                            <p className="text-forest-500 text-xs">Qty: {item.quantity}</p>
                          </div>
                          <p className="font-semibold text-forest-900 text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-forest-100 flex justify-between items-center">
                      <span className="text-forest-600 font-medium">Order Total</span>
                      <span className="text-xl font-bold text-forest-900">${foundOrder.total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3">
                    <Link to="/shop" className="flex-1 text-center bg-forest-900 text-white py-3 rounded-xl font-medium hover:bg-forest-800 transition-colors text-sm">
                      Continue Shopping
                    </Link>
                    <Link to="/contact" className="flex-1 text-center bg-white border border-forest-200 text-forest-700 py-3 rounded-xl font-medium hover:bg-forest-50 transition-colors text-sm">
                      Need Help?
                    </Link>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Info if no search yet */}
        {!searched && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            {[
              { icon: '📦', title: 'Processing', desc: 'Order received and being prepared' },
              { icon: '🚚', title: 'Shipped', desc: 'Your plants are on their way' },
              { icon: '🌿', title: 'Delivered', desc: 'Happy planting!' },
            ].map(step => (
              <div key={step.title} className="bg-white p-5 rounded-2xl border border-forest-50 shadow-sm text-center">
                <div className="text-3xl mb-3">{step.icon}</div>
                <p className="font-heading font-bold text-forest-900 text-sm">{step.title}</p>
                <p className="text-forest-500 text-xs mt-1">{step.desc}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TrackOrder;