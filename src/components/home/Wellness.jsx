import React from 'react';
import { motion } from 'framer-motion';
import { Wind, Sun, Heart, Focus, Sparkles } from 'lucide-react';
import back2 from "../../Image/ban2.jpg"

const features = [
  {
    icon: <Wind size={32} />,
    title: "Air Purification",
    description: "Our selected plants act as natural air filters, removing toxins like formaldehyde and benzene from your indoor environment."
  },
  {
    icon: <Sun size={32} />,
    title: "Vastu & Energy",
    description: "Plants placed according to Vastu principles can balance energies and invite prosperity and peace into your home."
  },
  {
    icon: <Heart size={32} />,
    title: "Emotional Wellness",
    description: "Caring for plants is proven to reduce stress, lower blood pressure, and improve overall mental health."
  },
  {
    icon: <Focus size={32} />,
    title: "Boost Productivity",
    description: "Having greenery in your workspace can increase focus, creativity, and memory retention by up to 20%."
  }
];

const Wellness = () => {
  return (
    <section className="py-24 bg-sage-light/20 relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-sage-light/30 rounded-l-full blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="flex items-center space-x-2 text-sage-dark mb-4 font-medium uppercase tracking-wider text-sm">
                <Sparkles size={16} />
                <span>More Than Just Decor</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-6 leading-tight">
                The Science & Magic of <br/> Indoor Plants
              </h2>
              <p className="text-forest-700 text-lg mb-12 max-w-lg leading-relaxed">
                Transform your home into a sanctuary of wellness. Discover how incorporating the right plants can elevate your daily life.
              </p>
            </motion.div>

            <div className="space-y-8">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  className="flex items-start space-x-6 group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-soft flex items-center justify-center text-sage group-hover:bg-sage group-hover:text-white transition-colors duration-300 flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-bold text-forest-900 mb-2 group-hover:text-sage transition-colors">{feature.title}</h3>
                    <p className="text-forest-600 leading-relaxed max-w-md">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[600px] rounded-[3rem] overflow-hidden"
          >
            <img 
              src= {back2} 
              alt="Wellness with Plants" 
              className="w-full h-full object-cover"
            />
            {/* Overlay card */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute bottom-8 left-8 right-8 glass rounded-3xl p-6"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-forest-900 flex items-center justify-center text-white text-xl font-bold">
                  94%
                </div>
                <p className="text-forest-900 font-medium">Of our customers reported feeling less stressed after adding our plants to their space.</p>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Wellness;
