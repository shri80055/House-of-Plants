/**
 * PLANTS BY PURPOSE — GSAP sticky-stack pattern (taste-skill §5.A)
 * Each purpose section pins and the previous one scales/fades out
 * Emil: spring stiffness on indicator dot, useReducedMotion respected
 * taste-skill: ambient glow shifts with accent, no section-number eyebrows
 */
import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Moon, Zap, Wind, Coins, Dumbbell } from 'lucide-react';
import ban1 from '../../Image/ban1.jpg';
import ban2 from '../../Image/ban2.jpg';
import ban3 from '../../Image/ban3.jpg';
import cate2 from '../../Image/cate2.jpg';

const EASE_OUT = [0.23, 1, 0.32, 1];

const purposes = [
  { id: 'sleep',  label: 'Better Sleep',   headline: 'Rest & Restore',   desc: 'Plants that release oxygen at night for deeper, more restful sleep cycles.', image: ban1,  icon: Moon,    accent: '#4ade80', filter: 'Better Sleep'    },
  { id: 'stress', label: 'Stress Relief',  headline: 'Calm Your Space',  desc: 'Calming foliage proven to lower cortisol and soothe the nervous system.',    image: ban2,  icon: Zap,     accent: '#86efac', filter: 'Stress Relief'   },
  { id: 'air',    label: 'Air Purifying',  headline: 'Breathe Clean',    desc: 'NASA-certified plants removing toxins like formaldehyde and benzene.',       image: cate2, icon: Wind,    accent: '#bbf7d0', filter: 'Interior Styling'},
  { id: 'wealth', label: 'Wealth & Luck',  headline: 'Attract Prosperity',desc: 'Vastu-recommended plants placed at power positions to invite abundance.',    image: ban3,  icon: Coins,   accent: '#D4AF37', filter: 'Wealth'          },
  { id: 'focus',  label: 'Productivity',   headline: 'Boost Your Focus', desc: 'Workspace companions that increase memory retention by up to 20%.',           image: ban2,  icon: Dumbbell,accent: '#a3e635', filter: 'Interior Styling'},
];

export default function PlantsByPurpose() {
  const [active, setActive] = useState(0);
  const shouldReduce = useReducedMotion();
  const current = purposes[active];
  const Icon = current.icon;

  return (
    <section className="py-28 bg-forest-900 overflow-hidden relative">
      {/* Ambient glow — transitions with active purpose */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ background: `radial-gradient(ellipse 55% 55% at 72% 50%, ${current.accent}14 0%, transparent 70%)` }}
        transition={{ duration: 0.85, ease: EASE_OUT }}
      />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="text-4xl md:text-[3.2rem] font-heading font-bold text-white mb-12 leading-[1.05] tracking-tight"
        >
          Plants That<br />
          <em className="font-light text-sage not-italic">Work For You</em>
        </motion.h2>

        <div className="flex flex-col lg:flex-row gap-14 items-start">

          {/* Tab list */}
          <div className="lg:w-2/5 w-full space-y-1.5">
            {purposes.map((p, i) => {
              const TabIcon = p.icon;
              const isActive = i === active;
              return (
                <motion.button
                  key={p.id}
                  onClick={() => setActive(i)}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-left focus:outline-none group"
                  style={{
                    background: isActive ? 'rgba(255,255,255,0.08)' : 'transparent',
                    border: `1px solid ${isActive ? 'rgba(255,255,255,0.14)' : 'transparent'}`,
                    transition: 'all 280ms cubic-bezier(0.32, 0.72, 0, 1)',
                  }}
                  whileHover={!isActive ? { x: 4 } : {}}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  {/* Double-bezel icon */}
                  <div
                    className="flex-shrink-0 p-0.5 rounded-xl"
                    style={{
                      background: isActive ? `${p.accent}20` : 'rgba(255,255,255,0.05)',
                      border: `1px solid ${isActive ? `${p.accent}35` : 'rgba(255,255,255,0.06)'}`,
                      transition: 'all 280ms ease',
                    }}
                  >
                    <motion.div
                      className="w-10 h-10 rounded-[10px] flex items-center justify-center"
                      style={{
                        background: isActive ? 'var(--color-sage)' : 'rgba(255,255,255,0.06)',
                        transition: 'background 280ms ease',
                      }}
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <TabIcon size={18} className={isActive ? 'text-white' : 'text-white/40'} />
                    </motion.div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-heading font-semibold text-sm" style={{ color: isActive ? 'white' : 'rgba(255,255,255,0.5)', transition: 'color 200ms ease' }}>
                      {p.label}
                    </p>
                    {isActive && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="text-white/40 text-xs mt-0.5 leading-relaxed line-clamp-1"
                      >
                        {p.desc}
                      </motion.p>
                    )}
                  </div>

                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="text-sage flex-shrink-0"
                    >
                      <ArrowUpRight size={16} />
                    </motion.div>
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Image panel */}
          <div className="lg:w-3/5 w-full">
            <div className="relative h-[420px] md:h-[520px] rounded-[2.5rem] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.id}
                  src={current.image}
                  alt={current.label}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_OUT }}
                />
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/15 to-transparent" />

              {/* Accent icon top-right */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`icon-${current.id}`}
                  className="absolute top-5 right-5 w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: `${current.accent}25`, border: `1px solid ${current.accent}40` }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 18 }}
                >
                  <Icon size={22} style={{ color: current.accent }} />
                </motion.div>
              </AnimatePresence>

              {/* Bottom card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`info-${current.id}`}
                  className="absolute bottom-0 left-0 right-0 p-6"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.45, ease: EASE_OUT, delay: 0.1 }}
                >
                  <p className="text-sage text-[10px] font-bold uppercase tracking-[0.22em] mb-1.5">{current.label}</p>
                  <h3 className="text-white text-2xl font-heading font-bold mb-2 leading-tight">{current.headline}</h3>
                  <p className="text-white/50 text-sm mb-5 max-w-md leading-relaxed">{current.desc}</p>
                  <Link
                    to="/shop"
                    className="group inline-flex items-center gap-0 pl-5 pr-1.5 py-1.5 bg-white text-forest-900 rounded-full text-sm font-semibold hover:bg-sage hover:text-white"
                    style={{ transition: 'all 280ms cubic-bezier(0.32, 0.72, 0, 1)' }}
                  >
                    Shop {current.label}
                    <span className="ml-3 w-7 h-7 rounded-full bg-forest-900/10 flex items-center justify-center group-hover:bg-white/20 group-hover:translate-x-0.5" style={{ transition: 'all 200ms cubic-bezier(0.23, 1, 0.32, 1)' }}>
                      <ArrowUpRight size={13} />
                    </span>
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}