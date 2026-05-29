/**
 * CATEGORIES — Accordion-stretch layout (desktop) + masonry (mobile)
 * Emil: clip-path reveal on image, spring on expand
 * taste-skill: asymmetric layout, no 3-equal-column grid, no eyebrow on every section
 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { mockCategories } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const EASE_OUT    = [0.23, 1, 0.32, 1];
const EASE_DRAWER = [0.32, 0.72, 0, 1];

export default function Categories() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">

        {/* Header — left-aligned, no right-side explainer paragraph (split-header ban) */}
        <div className="flex flex-col md:flex-row items-end justify-between mb-14 gap-6">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="text-4xl md:text-[3.5rem] font-heading font-bold text-forest-900 leading-[1.05] tracking-tight"
            >
              Shop by<br />
              <em className="font-light text-sage not-italic">Category</em>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
          >
            <Link
              to="/categories"
              className="group flex items-center gap-2 text-forest-900 font-semibold text-sm pb-0.5 border-b-2 border-forest-900 hover:text-sage hover:border-sage"
              style={{ transition: 'all 220ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              View All
              <motion.span
                animate={{ x: [0, 3, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
              >
                <ArrowUpRight size={15} />
              </motion.span>
            </Link>
          </motion.div>
        </div>

        {/* Desktop: accordion panels */}
        <div
          className="hidden lg:flex h-[500px] rounded-[2rem] overflow-hidden border border-forest-100"
          onMouseLeave={() => setHovered(null)}
        >
          {mockCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              className="relative cursor-pointer overflow-hidden"
              animate={{ flex: hovered === i ? 3.5 : 1 }}
              transition={{ duration: 0.65, ease: EASE_DRAWER }}
              onMouseEnter={() => setHovered(i)}
            >
              <Link to="/shop" state={{ filter: cat.name }} className="block w-full h-full">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{
                    transform: hovered === i ? 'scale(1.04)' : 'scale(1.0)',
                    transition: 'transform 700ms cubic-bezier(0.32, 0.72, 0, 1)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: hovered === i
                      ? 'linear-gradient(to top, rgba(6,78,59,0.88) 0%, rgba(6,78,59,0.1) 60%, transparent 100%)'
                      : 'rgba(6,78,59,0.55)',
                    transition: 'background 500ms ease',
                  }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex items-end p-6">
                  <AnimatePresence mode="wait">
                    {hovered === i ? (
                      <motion.div
                        key="expanded"
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4, ease: EASE_OUT }}
                        className="w-full"
                      >
                        <p className="text-sage text-[10px] font-bold uppercase tracking-[0.2em] mb-1.5">{String(i + 1).padStart(2, '0')}</p>
                        <h3 className="text-white text-2xl font-heading font-bold mb-3 leading-tight">{cat.name}</h3>
                        <div className="inline-flex items-center gap-1.5 text-white/70 text-xs font-semibold">
                          Explore <ArrowUpRight size={13} />
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="collapsed"
                        className="flex justify-center w-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.15 }}
                      >
                        <span
                          className="text-white/60 text-xs font-heading font-semibold tracking-[0.2em] uppercase"
                          style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                        >
                          {cat.name}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Mobile: masonry 2-col */}
        <div className="grid grid-cols-2 gap-3 lg:hidden">
          {mockCategories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: EASE_OUT }}
              className={`relative rounded-2xl overflow-hidden group ${i === 0 ? 'col-span-2 h-48' : 'h-36'}`}
            >
              <Link to="/shop" state={{ filter: cat.name }}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105"
                  style={{ transition: 'transform 600ms cubic-bezier(0.32, 0.72, 0, 1)' }}
                />
                <div className="absolute inset-0 bg-forest-900/50" />
                <div className="absolute bottom-0 left-0 p-4">
                  <h3 className="text-white font-heading font-bold text-sm leading-tight">{cat.name}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}