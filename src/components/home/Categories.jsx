import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { mockCategories } from '../../data/mockData';
import { Link } from 'react-router-dom';

const MagneticButton = ({ children, className }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.1, y: middleY * 0.1 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.div
      className={className}
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const Categories = () => {
  return (
    <section className="py-24 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-4">Shop by Category</h2>
            <p className="text-forest-700 text-lg max-w-lg">Find the perfect plant based on your specific needs, aesthetics, and lifestyle.</p>
          </div>
          <Link to="/categories" className="hidden md:block text-forest-800 font-medium hover:text-sage transition-colors pb-2 border-b-2 border-transparent hover:border-sage">
            View All Categories
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mockCategories.map((category, i) => (
            <MagneticButton key={category.id} className="relative group rounded-3xl overflow-hidden cursor-pointer h-96">
              <Link to={`/category/${category.id}`}>
                {/* Image Wrapper */}
                <div className="w-full h-full relative overflow-hidden">
                  <motion.div 
                    className="w-full h-full"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
                  >
                    <img 
                      src={category.image} 
                      alt={category.name} 
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 via-forest-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-white text-2xl font-heading font-bold mb-2">{category.name}</h3>
                  <div className="w-8 h-1 bg-sage rounded-full transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-100" />
                </div>
              </Link>
            </MagneticButton>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
