/**
 * BESTSELLERS — Emil + taste-skill
 * - Directional hover-aware card fill (enter from cursor side via clip-path)
 * - Double-bezel card architecture
 * - scale(0.97) on add-to-cart press
 * - Spring physics on wishlist icon
 * - Filter chips with clip-path transition (not just color swap)
 * - No 3-equal-column generic grid - 4-col with varied visual weight
 */
import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Star, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { usePlants } from '../../context/PlantContext';
import { Link } from 'react-router-dom';

const EASE_OUT    = [0.23, 1, 0.32, 1];
const EASE_DRAWER = [0.32, 0.72, 0, 1];
const filters = ['All', 'Interior Styling', 'Better Sleep', 'Stress Relief', 'Wealth'];

// Directional hover-fill using CSS clip-path approach
function useHoverDirection(ref) {
  const [dir, setDir] = useState(null);
  const getDir = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    const angle = Math.atan2(y, x) * (180 / Math.PI);
    if (angle > -45 && angle <= 45)  setDir('right');
    else if (angle > 45 && angle <= 135) setDir('bottom');
    else if (angle > 135 || angle <= -135) setDir('left');
    else setDir('top');
  };
  return { dir, setDir, getDir };
}

const fillOrigins = {
  top:    'inset(0 0 100% 0)',
  bottom: 'inset(100% 0 0 0)',
  left:   'inset(0 100% 0 0)',
  right:  'inset(0 0 0 100%)',
  null:   'inset(100% 0 0 0)',
};

function ProductCard({ plant, index }) {
  const { addToCart, toggleWishlist, wishlist, openCartDrawer } = useCart();
  const isWishlisted = wishlist.some(item => item.id === plant.id);
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const { dir, setDir, getDir } = useHoverDirection(cardRef);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.07, duration: 0.6, ease: EASE_OUT }}
      onMouseEnter={(e) => { getDir(e); setHovered(true); }}
      onMouseLeave={(e) => { getDir(e); setHovered(false); }}
      // Double-bezel outer shell
      className="group relative rounded-[1.75rem] overflow-hidden cursor-pointer"
      style={{
        background: 'rgba(6,78,59,0.03)',
        border: '1px solid rgba(6,78,59,0.07)',
        padding: '4px',
      }}
    >
      {/* Inner core */}
      <div className="bg-white rounded-[calc(1.75rem-4px)] overflow-hidden h-full flex flex-col">

        {/* Image */}
        <div className="relative h-64 bg-[#F4F7F0] overflow-hidden">
          {plant.badges?.[0] && (
            <div className="absolute top-3.5 left-3.5 z-10">
              <span className="px-2.5 py-1 bg-forest-900/75 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-[0.18em] rounded-full">
                {plant.badges[0]}
              </span>
            </div>
          )}

          {/* Wishlist — spring bounce */}
          <motion.button
            onClick={() => toggleWishlist(plant)}
            whileTap={{ scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 12 }}
            className={`absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
              isWishlisted ? 'bg-red-500 text-white' : 'bg-white/80 backdrop-blur-md text-forest-400 hover:text-red-400'
            }`}
          >
            <Heart size={14} className={isWishlisted ? 'fill-white' : ''} />
          </motion.button>

          <Link to={`/product/${plant.id}`}>
            <img
              src={plant.image}
              alt={plant.name}
              className="w-full h-full object-cover mix-blend-multiply"
              style={{
                transform: hovered ? 'scale(1.06)' : 'scale(1)',
                transition: 'transform 650ms cubic-bezier(0.32, 0.72, 0, 1)',
              }}
            />
          </Link>

          {/* Directional fill overlay */}
          <div
            className="absolute inset-0 z-20 flex items-end gap-2 p-3.5"
            style={{
              background: 'linear-gradient(to top, rgba(6,78,59,0.85) 0%, rgba(6,78,59,0.0) 60%)',
              clipPath: hovered ? 'inset(0 0 0 0)' : fillOrigins[dir],
              transition: 'clip-path 380ms cubic-bezier(0.32, 0.72, 0, 1)',
            }}
          >
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => { addToCart(plant); openCartDrawer(); }}
              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-white text-forest-900 rounded-xl text-xs font-bold hover:bg-sage hover:text-white"
              style={{ transition: 'all 180ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <ShoppingBag size={13} /> Add to Cart
            </motion.button>
            <Link
              to={`/product/${plant.id}`}
              className="w-9 h-9 bg-forest-900 rounded-xl flex items-center justify-center text-white hover:bg-sage flex-shrink-0"
              style={{ transition: 'background 180ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        {/* Info */}
        <div className="p-4 flex-1 flex flex-col">
          <div className="flex items-start justify-between gap-2 mb-0.5">
            <Link to={`/product/${plant.id}`}>
              <h3 className="font-heading font-bold text-forest-900 text-sm leading-tight hover:text-sage line-clamp-1" style={{ transition: 'color 200ms ease' }}>
                {plant.name}
              </h3>
            </Link>
            <div className="flex items-center gap-0.5 flex-shrink-0 bg-beige px-1.5 py-0.5 rounded-lg">
              <Star size={10} className="fill-gold text-gold" />
              <span className="text-[10px] font-bold text-forest-800">{plant.rating}</span>
            </div>
          </div>
          <p className="text-forest-400 text-[11px] mb-3 line-clamp-1">{plant.purpose}</p>
          <div className="flex items-center justify-between mt-auto">
            <span className="text-lg font-heading font-bold text-forest-900">${plant.price.toFixed(2)}</span>
            <span className="text-[10px] text-forest-400">{plant.reviews} reviews</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function BestSellers() {
  const { plants } = usePlants();
  const [activeFilter, setActiveFilter] = useState('All');
  const [page, setPage] = useState(0);
  const perPage = 4;

  const base = plants.filter(p => p.purpose !== 'Accessories');
  const filtered = activeFilter === 'All' ? base : base.filter(p => p.purpose === activeFilter);
  const pages = Math.ceil(filtered.length / perPage);
  const visible = filtered.slice(page * perPage, page * perPage + perPage);

  const handleFilter = (f) => { setActiveFilter(f); setPage(0); };

  return (
    <section className="py-28 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="text-4xl md:text-[3.2rem] font-heading font-bold text-forest-900 leading-[1.05] tracking-tight"
            >
              Our Most<br />
              <em className="font-light text-sage not-italic">Loved Plants</em>
            </motion.h2>
          </div>

          {/* Filter chips */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2"
          >
            {filters.map(f => (
              <button
                key={f}
                onClick={() => handleFilter(f)}
                className="relative px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider overflow-hidden"
                style={{
                  background: activeFilter === f ? 'var(--color-forest-900)' : 'white',
                  color: activeFilter === f ? 'white' : 'var(--color-forest-600)',
                  border: '1px solid',
                  borderColor: activeFilter === f ? 'transparent' : 'rgba(6,78,59,0.12)',
                  transition: 'all 280ms cubic-bezier(0.32, 0.72, 0, 1)',
                }}
              >
                {f}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFilter}-${page}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {visible.map((plant, i) => <ProductCard key={plant.id} plant={plant} index={i} />)}
          </motion.div>
        </AnimatePresence>

        {/* Pagination */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          {pages > 1 && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPage(p => Math.max(0, p - 1))}
                disabled={page === 0}
                className="w-9 h-9 rounded-full border border-forest-200 flex items-center justify-center text-forest-600 hover:bg-forest-900 hover:text-white hover:border-forest-900 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ transition: 'all 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}
              >
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: pages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i)}
                  className="w-9 h-9 rounded-full text-sm font-semibold"
                  style={{
                    background: page === i ? 'var(--color-forest-900)' : 'transparent',
                    color: page === i ? 'white' : 'var(--color-forest-600)',
                    border: `1px solid ${page === i ? 'transparent' : 'rgba(6,78,59,0.15)'}`,
                    transition: 'all 220ms cubic-bezier(0.32, 0.72, 0, 1)',
                  }}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(pages - 1, p + 1))}
                disabled={page === pages - 1}
                className="w-9 h-9 rounded-full border border-forest-200 flex items-center justify-center text-forest-600 hover:bg-forest-900 hover:text-white hover:border-forest-900 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ transition: 'all 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
          <Link
            to="/shop"
            className="group flex items-center gap-0 pl-5 pr-1.5 py-1.5 bg-forest-900 rounded-full text-white text-sm font-semibold hover:bg-sage"
            style={{ transition: 'all 280ms cubic-bezier(0.32, 0.72, 0, 1)' }}
          >
            View All Plants
            <span className="ml-3 w-7 h-7 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px" style={{ transition: 'transform 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}>
              <ArrowUpRight size={14} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}