import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Welcome to the plant family! 🌿');
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-24 bg-forest-100 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-sage/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-beige/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sage-dark font-semibold text-sm uppercase tracking-widest mb-6"
          >
            Join the Green Movement
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-green-900 mb-6"
          >
            Get 10% Off Your First Order
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-forest-700 text-lg mb-10 max-w-xl mx-auto"
          >
            Subscribe to receive exclusive plant care tips, new arrivals, seasonal collections, and a welcome discount.
          </motion.p>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-6 py-4 bg-white/100 border border-green/200 text-white placeholder:text-white/50 rounded-full focus:outline-none focus:ring-2 focus:ring-sage backdrop-blur-md"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-white text-forest-900 rounded-full font-semibold hover:bg-beige transition-colors flex items-center justify-center shadow-float group"
            >
              {submitted ? (
                <><CheckCircle size={18} className="mr-2" /> Subscribed!</>
              ) : (
                <><Send size={18} className="mr-2 group-hover:translate-x-1 transition-transform" /> Subscribe</>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
