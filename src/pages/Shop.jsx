import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePlants } from '../context/PlantContext';
import { useCart } from '../context/CartContext';
import { Search, Filter, ShoppingBag, Eye, Star, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { mockCategories } from '../data/mockData';

const Shop = () => {
  const { plants } = usePlants();
  const { addToCart, toggleWishlist, wishlist, openCartDrawer } = useCart();
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState(location.state?.filter || 'All');

  useEffect(() => {
    if (location.state?.filter) {
      setFilter(location.state.filter);
    }
  }, [location.state?.filter]);

  const categories = ['All', ...mockCategories.map((c) => c.name)];

  const filteredPlants = plants.filter((plant) => {
    const matchesSearch = plant.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter =
      filter === 'All' ||
      plant.category === filter ||
      (plant.badges && plant.badges.includes(filter));
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-offwhite min-h-screen pb-24">
      {/* Header */}
      <div className="bg-forest-900 text-white pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-light/20 rounded-l-full blur-3xl" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Shop Collection</h1>
          <p className="text-forest-100 text-lg">Bring nature inside with our premium selection of mood-boosting, air-purifying, and aesthetically pleasing plants.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-12">
        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 space-y-6 md:space-y-0">
          <div className="flex space-x-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  filter === cat ? 'bg-forest-900 text-white' : 'bg-white text-forest-700 hover:bg-forest-50 border border-forest-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
            <input 
              type="text" 
              placeholder="Search plants..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white border border-forest-100 rounded-full focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent text-sm"
            />
          </div>
        </div>

        {/* Grid */}
        {filteredPlants.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence>
              {filteredPlants.map((plant, index) => {
                const isWishlisted = wishlist.some(item => item.id === plant.id);
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={plant.id}
                    className="group relative bg-white rounded-3xl p-4 transition-all duration-500 hover:shadow-float border border-forest-50"
                  >
                    {/* Badges */}
                    <div className="absolute top-6 left-6 z-10 flex flex-col space-y-2">
                      {plant.badges.slice(0, 1).map(badge => (
                        <span key={badge} className="bg-white/80 backdrop-blur-md text-forest-800 text-xs font-semibold px-3 py-1 rounded-full">
                          {badge}
                        </span>
                      ))}
                    </div>

                    <button 
                      onClick={() => toggleWishlist(plant)}
                      className={`absolute top-6 right-6 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center transition-all ${isWishlisted ? 'text-red-500' : 'text-forest-400 hover:text-red-500 hover:bg-white'}`}
                    >
                      <Heart size={18} className={isWishlisted ? 'fill-red-500' : ''} />
                    </button>

                    <Link to={`/product/${plant.id}`} className="block relative w-full h-80 rounded-2xl overflow-hidden bg-forest-50 mb-6">
                      <motion.img 
                        src={plant.image} 
                        alt={plant.name} 
                        className="w-full h-full object-cover mix-blend-multiply"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.6 }}
                      />
                      
                      {/* Quick Actions overlay */}
                      <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex justify-center space-x-3 bg-gradient-to-t from-forest-900/40 to-transparent">
                        <button 
                          onClick={(e) => { e.preventDefault(); addToCart(plant); openCartDrawer(); }}
                          className="bg-white text-forest-900 px-4 py-3 rounded-xl flex-1 flex items-center justify-center font-medium hover:bg-beige transition-colors text-sm shadow-lg"
                        >
                          <ShoppingBag size={16} className="mr-2" /> Add
                        </button>
                      </div>
                    </Link>

                    <div className="px-2">
                      <div className="flex justify-between items-start mb-2">
                        <Link to={`/product/${plant.id}`}>
                          <h3 className="text-xl font-heading font-semibold text-forest-900 hover:text-sage transition-colors line-clamp-1">{plant.name}</h3>
                        </Link>
                        <div className="flex items-center space-x-1 text-sm bg-beige-light px-2 py-1 rounded-md">
                          <Star size={14} className="fill-gold text-gold" />
                          <span className="font-medium text-forest-800">{plant.rating}</span>
                        </div>
                      </div>
                      <p className="text-forest-500 text-sm mb-4 line-clamp-1">{plant.purpose}</p>
                      <span className="text-2xl font-semibold text-forest-900">${plant.price.toFixed(2)}</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-forest-600 text-xl">No plants found matching your criteria.</p>
            <button onClick={() => {setSearchTerm(''); setFilter('All');}} className="mt-4 text-sage hover:text-forest-900 font-medium">Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
