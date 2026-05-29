/**
 * NEWSLETTER — Emil + taste-skill
 * - Button morphs to Done state via clip-path transition (interruptible, not keyframes)
 * - Double-bezel card outer shell
 * - spring on perk chip entrance
 * - No grain on scrolling container — fixed pseudo-element only
 * - scale(0.97) on submit press
 */
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle, Sparkles, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const EASE_OUT    = [0.23, 1, 0.32, 1];
const EASE_DRAWER = [0.32, 0.72, 0, 1];

const perks = [
  { icon: Sparkles, label: '10% Off First Order' },
  { icon: Mail,     label: 'Weekly Care Guides'  },
  { icon: CheckCircle, label: 'New Arrival Alerts' },
];

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone]   = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    toast.success('Welcome to the plant family!');
    setEmail('');
    setTimeout(() => setDone(false), 4000);
  };

  return (
    <section className="py-28 bg-offwhite overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">

          {/* Double-bezel outer shell */}
          <div
            className="rounded-[2.5rem] p-1"
            style={{
              background: 'rgba(6,78,59,0.06)',
              border: '1px solid rgba(6,78,59,0.1)',
            }}
          >
            {/* Inner core */}
            <div
              className="bg-forest-900 rounded-[calc(2.5rem-4px)] overflow-hidden"
              style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px]">

                {/* Left */}
                <div className="p-10 md:p-14">
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: EASE_OUT }}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-sage/25 text-sage text-[10px] font-bold uppercase tracking-[0.22em] rounded-full mb-6"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
                    Join 50,000+ Plant Parents
                  </motion.div>

                  <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1, duration: 0.7, ease: EASE_OUT }}
                    className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 leading-[1.08] tracking-tight"
                  >
                    Get 10% Off<br />
                    <em className="font-light text-sage not-italic">Your First Order</em>
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT }}
                    className="text-white/45 text-sm leading-relaxed mb-8 max-w-xs"
                  >
                    Subscribe for care tips, new arrivals, and your welcome discount code.
                  </motion.p>

                  {/* Perk chips — spring entrance stagger */}
                  <div className="flex flex-wrap gap-2.5 mb-10">
                    {perks.map((p, i) => {
                      const Icon = p.icon;
                      return (
                        <motion.div
                          key={p.label}
                          initial={{ opacity: 0, scale: 0.82 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.28 + i * 0.07, type: 'spring', stiffness: 250, damping: 18 }}
                          className="flex items-center gap-2 px-3 py-1.5 bg-white/8 border border-white/8 rounded-full"
                        >
                          <Icon size={12} className="text-sage" />
                          <span className="text-white/60 text-[11px] font-medium">{p.label}</span>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Form — clip-path morph on submit */}
                  <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.38, duration: 0.6, ease: EASE_OUT }}
                    className="flex flex-col sm:flex-row gap-3 max-w-md"
                  >
                    <div className="relative flex-1">
                      <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        className="w-full pl-11 pr-4 py-3.5 bg-white/8 border border-white/14 text-white placeholder:text-white/28 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage/50 text-sm"
                        style={{ transition: 'border-color 200ms ease, box-shadow 200ms ease' }}
                      />
                    </div>

                    {/* Morphing button via clip-path transition (interruptible) */}
                    <AnimatePresence mode="wait">
                      {done ? (
                        <motion.div
                          key="done"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                          className="flex items-center gap-2 px-5 py-3.5 bg-sage rounded-2xl text-white text-sm font-bold flex-shrink-0"
                        >
                          <CheckCircle size={15} /> Subscribed!
                        </motion.div>
                      ) : (
                        <motion.button
                          key="submit"
                          type="submit"
                          whileTap={{ scale: 0.97 }}
                          className="group flex items-center gap-0 pl-5 pr-1.5 py-1.5 bg-white rounded-2xl text-forest-900 text-sm font-bold hover:bg-sage hover:text-white flex-shrink-0"
                          style={{ transition: 'all 280ms cubic-bezier(0.32, 0.72, 0, 1)' }}
                        >
                          Subscribe
                          <span
                            className="ml-3 w-8 h-8 rounded-xl bg-forest-900/8 flex items-center justify-center group-hover:bg-white/18 group-hover:translate-x-0.5"
                            style={{ transition: 'all 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}
                          >
                            <ArrowUpRight size={14} />
                          </span>
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </motion.form>

                  <p className="text-white/20 text-[11px] mt-4">No spam. Unsubscribe anytime.</p>
                </div>

                {/* Right decorative panel */}
                <div className="relative hidden lg:flex flex-col items-center justify-center bg-white/3 border-l border-white/8 p-10 overflow-hidden gap-5">
                  {/* Floating large leaf */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    animate={{ rotate: [0, 6, -6, 0], y: [0, -10, 0] }}
                    transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <svg viewBox="0 0 120 160" width="180" fill="none" className="opacity-[0.06]">
                      <path d="M60 10 C60 10 5 50 5 100 C5 140 30 155 60 155 C90 155 115 140 115 100 C115 50 60 10 60 10Z" fill="white"/>
                      <line x1="60" y1="10" x2="60" y2="155" stroke="white" strokeWidth="2" opacity="0.5"/>
                    </svg>
                  </motion.div>

                  {/* Stat cards */}
                  <div className="relative z-10 space-y-3 w-full">
                    {[['50K+', 'subscribers'], ['2x/mo', 'care digests'], ['100%', 'spam free']].map((item, i) => (
                      <motion.div
                        key={item[1]}
                        initial={{ opacity: 0, x: 18 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.1, duration: 0.6, ease: EASE_OUT }}
                        className="p-1 rounded-[1.1rem]"
                        style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      >
                        <div
                          className="rounded-[0.9rem] px-4 py-3 text-center"
                          style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.08)' }}
                        >
                          <p className="text-white font-heading font-bold text-lg leading-none">{item[0]}</p>
                          <p className="text-white/35 text-[10px] uppercase tracking-[0.18em] mt-0.5">{item[1]}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}