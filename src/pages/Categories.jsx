import React from 'react';
import { motion } from 'framer-motion';
import { mockCategories, getCategoryPlantCount } from '../data/mockData';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Categories = () => {
  return (
    <div className="bg-offwhite min-h-screen pb-24">
      <div className="bg-forest-900 text-white pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-light/20 rounded-l-full blur-3xl" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Shop by Category</h1>
          <p className="text-forest-100 text-lg">
            Find the perfect plant for your space, lifestyle, or aesthetic needs.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockCategories.map((category, index) => {
            const count = getCategoryPlantCount(category.name);
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={category.id}
              >
                <Link
                  to="/shop"
                  state={{ filter: category.name }}
                  className="group relative block h-80 rounded-[2rem] overflow-hidden bg-forest-900"
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/30 to-transparent p-8 flex flex-col justify-end">
                    <span className="text-2xl mb-2" aria-hidden="true">
                      {category.emoji}
                    </span>
                    <h3 className="text-2xl font-heading font-bold text-white mb-1">{category.name}</h3>
                    <p className="text-sage-light/90 text-sm mb-3">
                      {count} {count === 1 ? 'plant' : 'plants'}
                    </p>
                    <div className="flex items-center text-sage font-medium opacity-0 transform translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                      Explore Collection <ArrowRight size={16} className="ml-2" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Categories;
