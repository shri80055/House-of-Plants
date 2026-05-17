import React from 'react';
import { motion } from 'framer-motion';

const PlaceholderPage = ({ title }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 md:px-8 py-32 min-h-[70vh] flex flex-col items-center justify-center text-center"
    >
      <div className="w-20 h-20 bg-sage-light/30 rounded-full flex items-center justify-center text-sage text-3xl mb-6">
        🌿
      </div>
      <h1 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-4">{title}</h1>
      <p className="text-forest-700 text-lg max-w-md">We are currently curating content for this page. Please check back later.</p>
    </motion.div>
  );
};

export default PlaceholderPage;
