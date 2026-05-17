import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { Package, Tag, Settings, LogOut, ChevronRight, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const { orders } = useOrders();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');

  if (!user) {
    navigate('/auth');
    return null;
  }

  const userOrders = orders.filter(o => o.customerEmail === user.email);

  const tabs = [
    { id: 'orders', label: 'My Orders', icon: <Package size={20} /> },
    { id: 'coupons', label: 'Coupons', icon: <Tag size={20} /> },
    { id: 'settings', label: 'Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="bg-offwhite min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-12">My Account</h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white p-6 rounded-3xl border border-forest-50 shadow-sm sticky top-32">
              <div className="flex items-center space-x-4 mb-8 pb-8 border-b border-forest-50">
                <div className="w-16 h-16 bg-sage text-white rounded-full flex items-center justify-center font-bold text-2xl">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h2 className="font-heading font-bold text-forest-900 text-lg">{user.name}</h2>
                  <p className="text-forest-500 text-sm">{user.email}</p>
                </div>
              </div>

              <nav className="space-y-2">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-2xl transition-colors ${
                      activeTab === tab.id ? 'bg-forest-900 text-white shadow-float' : 'text-forest-700 hover:bg-forest-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      {tab.icon}
                      <span className="font-medium">{tab.label}</span>
                    </div>
                    <ChevronRight size={18} className={activeTab === tab.id ? 'opacity-100' : 'opacity-50'} />
                  </button>
                ))}
                
                <button
                  onClick={() => { logout(); navigate('/'); }}
                  className="w-full flex items-center space-x-3 p-4 rounded-2xl text-red-500 hover:bg-red-50 transition-colors mt-4 font-medium"
                >
                  <LogOut size={20} />
                  <span>Log Out</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-3/4">
            <div className="bg-white p-8 rounded-3xl border border-forest-50 shadow-sm min-h-[500px]">
              <AnimatePresence mode="wait">
                {activeTab === 'orders' && (
                  <motion.div
                    key="orders"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <h2 className="text-2xl font-heading font-bold text-forest-900 mb-6">Order History</h2>
                    {userOrders.length === 0 ? (
                      <div className="text-center py-12">
                        <Package size={48} className="mx-auto text-forest-300 mb-4" />
                        <p className="text-forest-600 mb-6">You haven't placed any orders yet.</p>
                        <button onClick={() => navigate('/shop')} className="bg-forest-900 text-white px-6 py-3 rounded-xl font-medium hover:bg-forest-800 transition-colors">
                          Start Shopping
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {userOrders.map(order => (
                          <div key={order.id} className="border border-forest-100 rounded-2xl p-6 hover:border-forest-200 transition-colors">
                            <div className="flex justify-between items-center mb-4 pb-4 border-b border-forest-50">
                              <div>
                                <p className="text-sm text-forest-500 mb-1">Order #{order.id}</p>
                                <p className="font-medium text-forest-900">{new Date(order.date).toLocaleDateString()}</p>
                              </div>
                              <div className="text-right">
                                <p className="font-medium text-forest-900 mb-1">${order.total.toFixed(2)}</p>
                                <span className="inline-block px-3 py-1 bg-sage-light/30 text-sage-dark text-xs font-bold rounded-full">
                                  {order.status}
                                </span>
                              </div>
                            </div>
                            <div className="flex -space-x-4">
                              {order.items.slice(0, 4).map((item, i) => (
                                <img key={i} src={item.image} alt={item.name} className="w-16 h-16 rounded-full border-4 border-white object-cover bg-forest-50" />
                              ))}
                              {order.items.length > 4 && (
                                <div className="w-16 h-16 rounded-full border-4 border-white bg-forest-100 flex items-center justify-center text-forest-600 font-medium z-10">
                                  +{order.items.length - 4}
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                )}

                {activeTab === 'coupons' && (
                  <motion.div
                    key="coupons"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <h2 className="text-2xl font-heading font-bold text-forest-900 mb-6">Available Coupons</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="border border-dashed border-sage-dark bg-sage-light/10 rounded-2xl p-6 relative overflow-hidden">
                        <div className="absolute -right-4 -top-4 w-24 h-24 bg-sage-light/20 rounded-full" />
                        <h3 className="text-xl font-bold text-forest-900 mb-2">WELCOME10</h3>
                        <p className="text-forest-600 mb-4">10% off your next order</p>
                        <button className="text-sm font-medium text-sage hover:text-forest-900 transition-colors">Copy Code</button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'settings' && (
                  <motion.div
                    key="settings"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <h2 className="text-2xl font-heading font-bold text-forest-900 mb-6">Account Settings</h2>
                    <form className="space-y-6 max-w-md">
                      <div>
                        <label className="block text-sm font-medium text-forest-800 mb-2">Full Name</label>
                        <div className="relative">
                          <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
                          <input type="text" defaultValue={user.name} className="w-full pl-12 pr-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-forest-800 mb-2">Email Address</label>
                        <input type="email" defaultValue={user.email} disabled className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl opacity-70 cursor-not-allowed" />
                        <p className="text-xs text-forest-500 mt-2">Email address cannot be changed.</p>
                      </div>
                      <button type="button" className="bg-forest-900 text-white px-8 py-3 rounded-xl font-medium hover:bg-forest-800 transition-colors shadow-float">
                        Save Changes
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
