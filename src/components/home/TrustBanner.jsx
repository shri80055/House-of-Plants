import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Headphones, Leaf } from 'lucide-react';

const features = [
  { icon: <Truck size={28} />, title: 'Free Shipping', desc: 'On orders above ₹999' },
  { icon: <ShieldCheck size={28} />, title: '7-Day Guarantee', desc: 'Healthy plant or replaced free' },
  { icon: <Headphones size={28} />, title: 'Expert Support', desc: 'Lifelong plant care guidance' },
  { icon: <Leaf size={28} />, title: 'Eco Packaging', desc: '100% plastic-free delivery' },
];

const TrustBanner = () => {
  return (
    <section className="py-16 bg-white border-y border-forest-50">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-14 h-14 bg-forest-50 rounded-2xl flex items-center justify-center text-sage-dark mb-4 group-hover:bg-forest-900 group-hover:text-white transition-colors duration-500">
                {feature.icon}
              </div>
              <h4 className="font-heading font-bold text-forest-900 mb-1">{feature.title}</h4>
              <p className="text-forest-500 text-sm">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;
