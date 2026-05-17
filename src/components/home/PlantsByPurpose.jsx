import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import ban1 from '../../Image/ban1.jpg';
import ban2 from '../../Image/ban2.jpg';
import ban3 from '../../Image/ban3.jpg';
import cate2 from '../../Image/cate2.jpg';

const PlantsByPurpose = () => {
  return (
    <section className="py-24 bg-forest-900 text-offwhite overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-beige mb-6">Plants By Purpose</h2>
            <p className="text-forest-100 text-lg font-light leading-relaxed">
              We believe plants do more than just look good. They clean the air, boost your mood, increase productivity, and bring positive energy into your space.
            </p>
          </div>
          <Link to="/purpose" className="mt-6 md:mt-0 px-6 py-3 border border-beige/30 text-beige hover:bg-beige hover:text-forest-900 rounded-full transition-colors">
            Discover All Purposes
          </Link>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 auto-rows-[300px] gap-6">
          
          {/* Card 1: Large */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-2 lg:col-span-2 row-span-2 relative rounded-3xl overflow-hidden group cursor-pointer"
          >
            <div className="absolute inset-0 bg-black/20 z-10 group-hover:bg-black/40 transition-colors duration-500" />
            <img 
              src={ban1}
              alt="Better Sleep" 
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-transparent">
              <span className="text-sage-light font-medium tracking-wider text-sm uppercase mb-2">Rest & Restore</span>
              <h3 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3">Plants For Better Sleep</h3>
              <p className="text-white/80 max-w-md hidden md:block">Air-purifying plants that release oxygen at night to help you achieve deeper, more restful sleep.</p>
            </div>
          </motion.div>

          {/* Card 2: Medium */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 lg:col-span-2 row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer bg-forest-800"
          >
            <img 
              src={ban2}
              alt="Stress Relief" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-center">
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Stress Relief</h3>
              <p className="text-white/70 text-sm">Calming foliage to soothe your mind.</p>
            </div>
          </motion.div>

          {/* Card 3: Small */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 lg:col-span-1 row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer bg-sage"
          >
             <img 
              src={cate2}
              alt="Stress Relief" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-between">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
                💼
              </div>
              <div>
                <h3 className="text-xl font-heading font-bold text-white mb-1">Productivity</h3>
                <p className="text-forest-900 text-sm font-medium">For your workspace</p>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Small */}
          <motion.div 
            whileHover={{ scale: 0.98 }}
            className="md:col-span-1 lg:col-span-1 row-span-1 relative rounded-3xl overflow-hidden group cursor-pointer bg-beige"
          >
             <img 
              src={ban3}
              alt="Wealth" 
              className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end">
              <h3 className="text-xl font-heading font-bold text-forest-900 mb-1">Wealth & Luck</h3>
              <p className="text-forest-700 text-sm">Vastu recommended</p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default PlantsByPurpose;
