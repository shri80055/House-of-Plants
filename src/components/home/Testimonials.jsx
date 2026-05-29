/**
 * TESTIMONIALS — Emil + taste-skill
 * - Marquee background: CSS animation linear (correct for constant motion)
 * - Featured review: directional slide variants (ease-drawer)
 * - Quote ≤ 3 lines, attribution with hyphen not em-dash
 * - Spring on avatar transition
 * - Auto-advance with cleanup
 */
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const EASE_DRAWER = [0.32, 0.72, 0, 1];
const EASE_OUT    = [0.23, 1, 0.32, 1];

const testimonials = [
  { name: 'Priya Sharma',  role: 'Interior Designer', city: 'Mumbai',    rating: 5, text: 'Every plant arrives in perfect health. The packaging is beautiful and the care guide makes it impossible to fail. Quality is genuinely unmatched.',               initials: 'PS', bg: '#8A9A86' },
  { name: 'Rahul Mehta',   role: 'Tech Founder',      city: 'Bengaluru', rating: 5, text: 'Placed a Jade Plant at my desk after reading about Vastu. The energy shift in the office was noticeable. We have ordered 12 more for the whole floor.',         initials: 'RM', bg: '#064e3b' },
  { name: 'Ananya Verma',  role: 'Yoga Instructor',   city: 'Pune',      rating: 5, text: 'My Peace Lily has genuinely improved my sleep quality. I recommend House of Plants to every student in my class. The wellness curation is brilliant.',          initials: 'AV', bg: '#D4AF37' },
  { name: 'Karthik Iyer',  role: 'Architect',         city: 'Chennai',   rating: 5, text: 'The Vastu recommendations and care guides set this apart. It is a lifestyle upgrade wrapped in beautiful packaging. The Monstera is a showstopper.',              initials: 'KI', bg: '#5D6B5A' },
  { name: 'Deepika Nair',  role: 'Home Stylist',      city: 'Delhi',     rating: 5, text: 'The plant personality feature helped me pick the exact vibe for each room. Incredibly thoughtful curation and the delivery was faster than expected.',           initials: 'DN', bg: '#166534' },
];

const slideVariants = {
  enter: (dir) => ({ x: dir > 0 ? 56 : -56, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.45, ease: EASE_DRAWER } },
  exit: (dir) => ({ x: dir > 0 ? -40 : 40, opacity: 0, transition: { duration: 0.28 } }),
};

const MarqueeTrack = ({ items, reverse, speed }) => (
  <div className="overflow-hidden py-1.5">
    <motion.div
      className="flex gap-3 whitespace-nowrap"
      animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
    >
      {[...items, ...items].map((t, i) => (
        <div key={i} className="flex-shrink-0 w-64 bg-white/5 border border-white/8 rounded-xl p-4">
          <div className="flex gap-0.5 mb-2">
            {Array.from({ length: t.rating }).map((_, j) => <Star key={j} size={10} className="fill-gold text-gold" />)}
          </div>
          <p className="text-white/50 text-[11px] leading-relaxed line-clamp-2">{t.text}</p>
          <p className="text-white/30 text-[9px] font-semibold uppercase tracking-wider mt-2">{t.name}</p>
        </div>
      ))}
    </motion.div>
  </div>
);

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir]       = useState(1);
  const autoRef = useRef(null);

  const go = (i) => {
    setDir(i > active ? 1 : -1);
    setActive(i);
    clearInterval(autoRef.current);
    autoRef.current = setInterval(tick, 5200);
  };

  const tick = () => setActive(p => { setDir(1); return (p + 1) % testimonials.length; });

  useEffect(() => {
    autoRef.current = setInterval(tick, 5200);
    return () => clearInterval(autoRef.current);
  }, []);

  const t = testimonials[active];

  return (
    <section className="py-28 bg-forest-900 overflow-hidden relative">

      {/* Scrolling background marquees — two rows at different speeds */}
      <div className="absolute inset-0 flex flex-col justify-center gap-3 pointer-events-none">
        <MarqueeTrack items={testimonials} reverse={false} speed={42} />
        <MarqueeTrack items={[...testimonials].reverse()} reverse={true} speed={55} />
      </div>

      {/* Vignette to not fight foreground */}
      <div className="absolute inset-0 bg-forest-900/78 backdrop-blur-[2px]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className="text-4xl md:text-[3.2rem] font-heading font-bold text-white mb-14 text-center leading-[1.05] tracking-tight"
        >
          What Our Plant<br />
          <em className="font-light text-sage not-italic">Parents Say</em>
        </motion.h2>

        <div className="max-w-2xl mx-auto">
          {/* Stars */}
          <div className="flex justify-center gap-1.5 mb-8">
            {Array.from({ length: 5 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i, type: 'spring', stiffness: 320, damping: 14 }}
              >
                <Star size={22} className="fill-gold text-gold" />
              </motion.div>
            ))}
          </div>

          {/* Quote body — max 3 lines per Emil */}
          <div className="min-h-[100px] flex items-center justify-center mb-9 px-4">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.p
                key={active}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-lg md:text-xl text-white/85 text-center leading-relaxed font-light"
              >
                "{t.text}"
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Author — hyphen not em-dash */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`author-${active}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="flex flex-col items-center gap-2"
            >
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: t.bg }}
              >
                {t.initials}
              </div>
              <div className="text-center">
                <p className="font-heading font-bold text-white text-sm">{t.name}</p>
                <p className="text-white/35 text-xs">{t.role} - {t.city}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-5 mt-10">
            <button
              onClick={() => go((active - 1 + testimonials.length) % testimonials.length)}
              className="w-9 h-9 rounded-full border border-white/20 text-white/40 hover:border-white/50 hover:text-white flex items-center justify-center active:scale-[0.97]"
              style={{ transition: 'all 180ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <ChevronLeft size={16} />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => go(i)}
                  className="rounded-full focus:outline-none"
                  style={{
                    width: i === active ? '24px' : '7px',
                    height: '7px',
                    background: i === active ? 'var(--color-sage)' : 'rgba(255,255,255,0.22)',
                    transition: 'all 380ms cubic-bezier(0.32, 0.72, 0, 1)',
                  }}
                />
              ))}
            </div>

            <button
              onClick={() => go((active + 1) % testimonials.length)}
              className="w-9 h-9 rounded-full border border-white/20 text-white/40 hover:border-white/50 hover:text-white flex items-center justify-center active:scale-[0.97]"
              style={{ transition: 'all 180ms cubic-bezier(0.23, 1, 0.32, 1)' }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Trust strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6, ease: EASE_OUT }}
          className="mt-20 flex flex-wrap items-center justify-center gap-10 border-t border-white/8 pt-10"
        >
          {[['50,000+', 'Happy Customers'], ['4.9/5', 'Average Rating'], ['12,000+', 'Reviews'], ['98%', 'Would Recommend']].map(([val, lab]) => (
            <div key={lab} className="text-center">
              <p className="text-2xl font-heading font-bold text-white leading-none">{val}</p>
              <p className="text-white/35 text-[10px] uppercase tracking-[0.2em] mt-1">{lab}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}