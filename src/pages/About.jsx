import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Heart, ShieldCheck, Recycle } from 'lucide-react';

const About = () => {
  return (
    <div className="bg-offwhite min-h-screen pb-24">
      {/* Hero */}
      <div className="relative h-[60vh] bg-forest-900 flex items-center justify-center overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=2000" 
          alt="Greenhouse" 
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="relative z-10 text-center text-white px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-6"
          >
            Our Roots
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl max-w-2xl mx-auto text-forest-100"
          >
            Bringing the calm, beauty, and wellness of nature into your everyday spaces.
          </motion.p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6 text-lg text-forest-700"
          >
            <h2 className="text-4xl font-heading font-bold text-forest-900 mb-6">More Than Just a Plant Store</h2>
            <p>
              Founded in 2024, House of Plants began with a simple belief: humans need a connection to nature to thrive. We live in increasingly concrete and digital worlds, leading to stress, burnout, and disconnectedness.
            </p>
            <p>
              We are a modern lifestyle and wellness platform. We curate plants not just for their aesthetic appeal, but for their specific abilities to purify air, boost productivity, bring positive Vastu energy, and improve mental well-being.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[500px] rounded-[3rem] overflow-hidden shadow-float"
          >
            <img src="https://images.unsplash.com/photo-1610486809756-7497d39a3f9e?auto=format&fit=crop&q=80&w=1000" alt="Founder" className="w-full h-full object-cover" />
          </motion.div>
        </div>

        <div className="mb-32">
          <h2 className="text-4xl font-heading font-bold text-forest-900 text-center mb-16">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Leaf size={32} />, title: 'Premium Quality', desc: 'Every plant is hand-selected from our partnered local nurseries.' },
              { icon: <Heart size={32} />, title: 'Wellness First', desc: 'We categorize our plants based on how they improve your health and mood.' },
              { icon: <ShieldCheck size={32} />, title: 'Expert Support', desc: 'Lifelong plant care support to ensure your jungle thrives.' },
              { icon: <Recycle size={32} />, title: 'Sustainability', desc: 'Eco-friendly packaging and a commitment to zero plastic waste.' }
            ].map((value, i) => (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                key={value.title} 
                className="bg-white p-8 rounded-3xl text-center border border-forest-50 shadow-sm"
              >
                <div className="w-16 h-16 mx-auto bg-sage-light/20 text-sage-dark rounded-full flex items-center justify-center mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-forest-900 mb-3">{value.title}</h3>
                <p className="text-forest-600">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
