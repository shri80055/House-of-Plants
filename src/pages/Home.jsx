import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import BestSellers from '../components/home/BestSellers';
import PlantsByPurpose from '../components/home/PlantsByPurpose';
import Wellness from '../components/home/Wellness';
import Testimonials from '../components/home/Testimonials';
import Newsletter from '../components/home/Newsletter';
import TrustBanner from '../components/home/TrustBanner';

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-offwhite"
    >
      <Hero />
      <TrustBanner />
      <Categories />
      <BestSellers />
      <PlantsByPurpose />
      <Wellness />
      <Testimonials />
      <Newsletter />
    </motion.div>
  );
};

export default Home;
