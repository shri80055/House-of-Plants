import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const Wishlist = () => {
  const { wishlist, toggleWishlist, addToCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-offwhite px-4">
        <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-red-400 mb-6">
          <Heart size={40} className="fill-red-400" />
        </div>
        <h2 className="text-3xl font-heading font-bold text-forest-900 mb-4">Your wishlist is empty</h2>
        <p className="text-forest-600 mb-8 max-w-sm text-center">Save your favorite plants here to buy them later.</p>
        <Link to="/shop" className="bg-forest-900 text-white px-8 py-4 rounded-full font-medium hover:bg-forest-800 transition-colors shadow-float">
          Explore Plants
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-offwhite min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-12">Your Wishlist</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <AnimatePresence>
            {wishlist.map((plant) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={plant.id}
                className="group relative bg-white rounded-3xl p-4 transition-all duration-500 hover:shadow-float border border-forest-50"
              >
                <button 
                  onClick={() => toggleWishlist(plant)}
                  className="absolute top-6 right-6 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-red-500 hover:bg-red-50 transition-all shadow-sm"
                >
                  <Trash2 size={18} />
                </button>

                <Link to={`/product/${plant.id}`} className="block relative w-full h-64 rounded-2xl overflow-hidden bg-forest-50 mb-6">
                  <motion.img 
                    src={plant.image} 
                    alt={plant.name} 
                    className="w-full h-full object-cover mix-blend-multiply"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                </Link>

                <div className="px-2">
                  <Link to={`/product/${plant.id}`}>
                    <h3 className="text-lg font-heading font-semibold text-forest-900 hover:text-sage transition-colors line-clamp-1 mb-1">{plant.name}</h3>
                  </Link>
                  <div className="flex justify-between items-center mt-4">
                    <span className="text-xl font-semibold text-forest-900">${plant.price.toFixed(2)}</span>
                    <button 
                      onClick={() => addToCart(plant)}
                      className="bg-forest-900 text-white p-2.5 rounded-xl flex items-center justify-center hover:bg-forest-800 transition-colors shadow-sm"
                    >
                      <ShoppingBag size={18} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
