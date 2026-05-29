import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, Search, ShoppingBag, BookOpen } from 'lucide-react';

const quickLinks = [
  { icon: <Home size={18} />, label: 'Go Home', to: '/' },
  { icon: <ShoppingBag size={18} />, label: 'Shop Plants', to: '/shop' },
  { icon: <BookOpen size={18} />, label: 'Plant Journal', to: '/blog' },
  { icon: <Search size={18} />, label: 'Browse Categories', to: '/categories' },
];

const NotFound = () => {
  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 relative overflow-hidden">
      {/* Decorative blobs */}
      <motion.div
        className="absolute -top-32 -right-32 w-96 h-96 bg-sage/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.1, 1], rotate: [0, 15, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-32 -left-32 w-80 h-80 bg-beige/30 rounded-full blur-3xl"
        animate={{ scale: [1, 1.15, 1], rotate: [0, -10, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      />

      <div className="relative z-10 text-center max-w-xl">
        {/* Big leaf emoji with bounce */}
        <motion.div
          initial={{ scale: 0, rotate: -30 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 18 }}
          className="text-[120px] leading-none mb-6 select-none"
        >
          🪴
        </motion.div>

        {/* 404 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <p className="text-sage font-bold text-sm uppercase tracking-[0.3em] mb-3">Error 404</p>
          <h1 className="text-6xl md:text-7xl font-heading font-bold text-forest-900 mb-4 leading-none">
            Lost in the<br />
            <span className="italic text-sage font-light">jungle.</span>
          </h1>
          <p className="text-forest-600 text-lg leading-relaxed mb-10 max-w-md mx-auto">
            This page seems to have wandered off. Maybe it's repotting season — let's get you back to familiar ground.
          </p>
        </motion.div>

        {/* Quick links grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="grid grid-cols-2 gap-3 mb-8"
        >
          {quickLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-forest-50 shadow-sm text-forest-800 font-medium hover:bg-forest-900 hover:text-white hover:border-forest-900 transition-all duration-300 group"
            >
              <span className="w-8 h-8 bg-forest-50 group-hover:bg-white/20 rounded-xl flex items-center justify-center text-sage group-hover:text-white transition-colors flex-shrink-0">
                {link.icon}
              </span>
              {link.label}
            </Link>
          ))}
        </motion.div>

        {/* Primary CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-forest-900 text-white px-8 py-4 rounded-full font-medium hover:bg-sage transition-colors shadow-float text-lg"
          >
            Take me home 🌿
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;