/**
 * TRUST BANNER — Emil + taste-skill
 * Horizontal scroll on mobile, icon wobble on hover (spring, not linear)
 * scale(0.97) on press, custom cubic-bezier, no border on every row
 */
import React from 'react';
import { motion } from 'framer-motion';
import { Truck, ShieldCheck, Headphones, Leaf } from 'lucide-react';

const EASE_OUT = [0.23, 1, 0.32, 1];

const features = [
  { icon: Truck,       title: 'Free Shipping',   desc: 'Orders above ₹999',           num: '01' },
  { icon: ShieldCheck, title: '7-Day Guarantee', desc: 'Replace, no questions asked',  num: '02' },
  { icon: Headphones,  title: 'Expert Support',  desc: 'Lifelong plant care guidance', num: '03' },
  { icon: Leaf,        title: 'Eco Packaging',   desc: '100% plastic-free',            num: '04' },
];

export default function TrustBanner() {
  return (
    <section className="bg-white border-b border-forest-100">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-forest-100/70">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.6, ease: EASE_OUT }}
                className="group flex items-start gap-4 px-6 py-6 cursor-default"
              >
                {/* Double-bezel icon shell */}
                <div
                  className="flex-shrink-0 p-0.5 rounded-2xl"
                  style={{
                    background: 'rgba(6,78,59,0.04)',
                    border: '1px solid rgba(6,78,59,0.06)',
                  }}
                >
                  <motion.div
                    className="w-11 h-11 bg-forest-900 rounded-[14px] flex items-center justify-center"
                    whileHover={{ rotate: [0, -7, 7, 0], scale: 1.06 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                  >
                    <Icon size={18} className="text-sage" />
                  </motion.div>
                </div>

                <div className="pt-0.5">
                  <p className="font-heading font-semibold text-forest-900 text-sm group-hover:text-sage transition-colors" style={{ transition: 'color 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}>
                    {f.title}
                  </p>
                  <p className="text-forest-500 text-xs leading-relaxed mt-0.5">{f.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}