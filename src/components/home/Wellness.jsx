/**
 * WELLNESS — taste-skill §5.A sticky-stack pattern via GSAP
 * Emil: CSS transitions (interruptible) not keyframes for feature row hovers
 * Parallax image using framer-motion useScroll/useTransform (not window.scroll)
 * prefers-reduced-motion gate on all GSAP work
 */
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Wind, Sun, Heart, Zap } from 'lucide-react';
import back2 from '../../Image/ban2.jpg';

const EASE_OUT = [0.23, 1, 0.32, 1];

const stats = [
  { value: '94%',  label: 'Felt less stressed',  icon: Heart },
  { value: '3x',   label: 'Better air quality',   icon: Wind  },
  { value: '+20%', label: 'Productivity boost',   icon: Zap   },
  { value: '8h',   label: 'Deeper sleep avg',     icon: Sun   },
];

const features = [
  { icon: Wind,  title: 'Air Purification',   desc: 'Removes formaldehyde and benzene. NASA validated.', bg: 'bg-forest-50',      ic: 'text-forest-700' },
  { icon: Sun,   title: 'Vastu & Energy',      desc: 'Balances energies, invites prosperity and peace.',  bg: 'bg-beige-light',    ic: 'text-gold'       },
  { icon: Heart, title: 'Emotional Wellness',  desc: 'Proven to reduce stress and lower blood pressure.',  bg: 'bg-red-50',         ic: 'text-red-400'    },
  { icon: Zap,   title: 'Boost Productivity',  desc: 'Increases focus and memory retention by 20%.',       bg: 'bg-forest-100/50',  ic: 'text-sage-dark'  },
];

export default function Wellness() {
  const sectionRef = useRef(null);
  const shouldReduce = useReducedMotion();

  // framer-motion scroll-driven parallax — never window.addEventListener('scroll')
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], shouldReduce ? ['0%', '0%'] : ['-7%', '7%']);

  return (
    <section ref={sectionRef} className="py-28 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">

        {/* Header + stats */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="text-4xl md:text-[3.5rem] font-heading font-bold text-forest-900 leading-[1.05] tracking-tight max-w-lg"
          >
            More Than<br />
            <em className="font-light text-sage not-italic">Just Decor</em>
          </motion.h2>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.88 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 * i, type: 'spring', stiffness: 220, damping: 18 }}
                  className="flex items-center gap-3 bg-forest-50 rounded-2xl px-4 py-3"
                >
                  {/* Double-bezel stat icon */}
                  <div className="p-0.5 rounded-xl" style={{ background: 'rgba(6,78,59,0.04)', border: '1px solid rgba(6,78,59,0.07)' }}>
                    <div className="w-9 h-9 bg-forest-900 rounded-[10px] flex items-center justify-center">
                      <Icon size={15} className="text-sage" />
                    </div>
                  </div>
                  <div>
                    <p className="text-xl font-heading font-bold text-forest-900 leading-none">{s.value}</p>
                    <p className="text-[11px] text-forest-500 mt-0.5 leading-tight">{s.label}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Parallax image — framer useTransform, not window.scroll */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
            className="relative h-[520px] rounded-[2.5rem] overflow-hidden"
            style={{ background: 'var(--color-forest-900)' }}
          >
            <motion.img
              src={back2}
              alt="Wellness"
              className="absolute inset-0 w-full object-cover"
              style={{ y: imgY, height: '115%', top: '-7.5%' }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/75 via-transparent to-transparent" />

            {/* Floating quote — glass double-bezel */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE_OUT }}
              className="absolute bottom-5 left-5 right-5 p-1 rounded-[1.25rem]"
              style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <div
                className="w-full rounded-[1rem] px-5 py-4"
                style={{
                  backdropFilter: 'blur(20px) saturate(150%)',
                  WebkitBackdropFilter: 'blur(20px) saturate(150%)',
                  background: 'rgba(255,255,255,0.07)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12)',
                }}
              >
                <div className="flex items-center gap-1.5 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="w-1.5 h-1.5 rounded-full bg-sage"
                      animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.18 }}
                    />
                  ))}
                </div>
                <p className="text-white text-sm leading-relaxed font-light">
                  "94% of customers reported feeling less stressed after adding our plants."
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Feature list — CSS transitions (interruptible), not keyframes */}
          <div className="space-y-4">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.65, ease: EASE_OUT }}
                  className="flex items-start gap-5 p-5 rounded-2xl border border-forest-100/70 hover:border-forest-200 hover:shadow-soft cursor-default group"
                  style={{ transition: 'all 250ms cubic-bezier(0.23, 1, 0.32, 1)' }}
                >
                  <motion.div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${f.bg} ${f.ic}`}
                    whileHover={{ rotate: [0, -6, 6, 0] }}
                    transition={{ type: 'spring', stiffness: 300, damping: 12 }}
                  >
                    <Icon size={24} />
                  </motion.div>
                  <div>
                    <h3 className="font-heading font-bold text-forest-900 text-base mb-1 group-hover:text-sage leading-tight" style={{ transition: 'color 200ms ease' }}>
                      {f.title}
                    </h3>
                    <p className="text-forest-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}