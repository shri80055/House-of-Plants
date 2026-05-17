import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { usePlants } from '../../context/PlantContext';
import { Link } from 'react-router-dom';

const ProductCard = ({ plant, index }) => {
  const { addToCart, toggleWishlist, wishlist, openCartDrawer } = useCart();
  const isWishlisted = wishlist.some(item => item.id === plant.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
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

      {/* Wishlist Button */}
      <button 
        onClick={() => toggleWishlist(plant)}
        className={`absolute top-6 right-6 z-10 w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center transition-all ${isWishlisted ? 'text-red-500' : 'text-forest-400 hover:text-red-500 hover:bg-white'}`}
      >
        <Heart size={18} className={isWishlisted ? 'fill-red-500' : ''} />
      </button>

      {/* Image Gallery Wrapper */}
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
          <button className="bg-forest-900 text-white p-3 rounded-xl hover:bg-forest-800 transition-colors shadow-lg">
            <Eye size={18} />
          </button>
        </div>
      </Link>

      {/* Content */}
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
        <div className="flex justify-between items-center">
          <span className="text-2xl font-semibold text-forest-900">${plant.price.toFixed(2)}</span>
        </div>
      </div>
    </motion.div>
  );
};

const BestSellers = () => {
  const { plants } = usePlants();
  const bestSellers = plants.filter(p => p.purpose !== 'Accessories').slice(0, 8);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-4">Curated Best Sellers</h2>
          <p className="text-forest-700 text-lg">Our most loved plants, carefully selected for their beauty, benefits, and ease of care.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestSellers.map((plant, index) => (
            <ProductCard key={plant.id} plant={plant} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/shop" className="inline-block px-8 py-4 border-2 border-forest-900 text-forest-900 rounded-full font-medium hover:bg-forest-900 hover:text-white transition-colors">
            View All Plants
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
