import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Priya Sharma',
    role: 'Interior Designer',
    avatar: '🌿',
    rating: 5,
    text: 'House of Plants completely transformed my clients\' spaces. The quality of their curated selection is unmatched — every plant arrives healthy and beautifully packaged.',
  },
  {
    name: 'Rahul Mehta',
    role: 'Tech Founder',
    avatar: '🍀',
    rating: 5,
    text: 'I placed a Jade Plant on my office desk after reading about its Vastu benefits. My team loves the energy shift. We\'ve ordered 12 more for the entire office!',
  },
  {
    name: 'Ananya Verma',
    role: 'Yoga Instructor',
    avatar: '🌱',
    rating: 5,
    text: 'The wellness-based curation is genius. My Peace Lily has genuinely improved my sleep quality. I recommend House of Plants to all my students.',
  },
  {
    name: 'Karthik Iyer',
    role: 'Architect',
    avatar: '🌳',
    rating: 5,
    text: 'What sets them apart is the care guide and Vastu recommendations. It\'s not just a plant store — it\'s a lifestyle upgrade. Beautiful packaging too!',
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-sage font-semibold text-sm uppercase tracking-widest mb-4"
          >
            Loved by Thousands
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-4"
          >
            What Our Community Says
          </motion.h2>
        </div>

        {/* Infinite scroll marquee effect */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-offwhite to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-offwhite to-transparent z-10" />

          <motion.div
            className="flex gap-8"
            animate={{ x: [0, -1200] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...testimonials, ...testimonials].map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[380px] bg-white p-8 rounded-3xl border border-forest-50 shadow-sm"
              >
                <div className="flex text-gold mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={16} className="fill-gold" />
                  ))}
                </div>
                <p className="text-forest-700 leading-relaxed mb-6 text-sm">{t.text}</p>
                <div className="flex items-center space-x-4 pt-4 border-t border-forest-50">
                  <div className="w-12 h-12 bg-forest-50 rounded-full flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-heading font-bold text-forest-900">{t.name}</p>
                    <p className="text-forest-500 text-sm">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
