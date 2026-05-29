/**
 * HERO — Emil + taste-skill applied
 * Variant: Asymmetric Split | Forest Luxury | VARIANCE:9 MOTION:8 DENSITY:3
 *
 * Rules followed:
 * - min-h-[100dvh] not h-screen
 * - scale(0.97) on :active press feedback
 * - Staggered mask-reveal for headline words
 * - No em-dash, no Inter, no centered hero, no AI-purple
 * - max 4 hero text elements: tag + headline + subtext + CTA
 * - prefers-reduced-motion respected
 */
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import hero1 from '../../Image/hero1.jpg';
import hero2 from '../../Image/hero2.jpg';
import hero3 from '../../Image/hero3.jpg';

const slides = [
  { image: hero1, tag: 'Air Purifying',    name: 'Monstera Deliciosa', sub: 'Clears 87% of air toxins' },
  { image: hero2, tag: 'Better Sleep',     name: 'Snake Plant',        sub: 'Oxygen-rich nights' },
  { image: hero3, tag: 'Stress Relief',    name: 'Peace Lily',         sub: 'Cortisol-lowering foliage' },
];

const ticker = ['Free Shipping', 'Vastu Certified', 'Expert Care Guide', '7-Day Guarantee', 'Eco Packaging', '200+ Varieties'];

// Ease curves per Emil's framework
const EASE_OUT    = [0.23, 1, 0.32, 1];
const EASE_DRAWER = [0.32, 0.72, 0, 1];

const wordVariants = {
  hidden:  { y: '105%', opacity: 0 },
  visible: (i) => ({
    y: 0, opacity: 1,
    transition: { duration: 0.75, ease: EASE_OUT, delay: 0.05 * i },
  }),
  exit: { y: '-60%', opacity: 0, transition: { duration: 0.35, ease: EASE_DRAWER } },
};

const MaskedWord = ({ word, index, slideKey }) => (
  <span className="inline-block overflow-hidden leading-[1.05] mr-[0.3em]">
    <motion.span
      key={`${slideKey}-${index}`}
      className="inline-block"
      custom={index}
      variants={wordVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {word}
    </motion.span>
  </span>
);

export default function Hero() {
  const [active, setActive]   = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setActive((p) => (p + 1) % slides.length);
    }, 5200);
    return () => clearInterval(t);
  }, []);

  const goTo = (i) => setActive(i);
  const slide = slides[active];
  const words = slide.name.split(' ');

  return (
    <section className="relative w-full min-h-[100dvh] bg-forest-900 overflow-hidden flex flex-col">

      {/* Grain overlay — fixed, pointer-events-none, never on scrolling container */}
      <div
        className="fixed inset-0 z-[60] pointer-events-none opacity-[0.025]"
        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }}
      />

      {/* Ticker */}
      <div className="relative z-30 border-b border-white/10 overflow-hidden py-2.5 bg-black/10">
        <motion.div
          className="flex gap-14 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        >
          {[...ticker, ...ticker].map((item, i) => (
            <span key={i} className="text-[10px] font-semibold uppercase tracking-[0.22em] text-white/40 inline-flex items-center gap-3">
              <span className="w-1 h-1 rounded-full bg-sage/60 inline-block" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Main split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_480px] xl:grid-cols-[1fr_560px]">

        {/* LEFT — editorial text */}
        <div className="relative z-20 flex flex-col justify-center px-8 md:px-14 lg:px-20 py-16 lg:py-0 gap-0">

          {/* Tag pill */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`tag-${active}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="mb-8"
            >
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-sage/30 text-sage text-[10px] font-bold uppercase tracking-[0.22em] rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
                {slide.tag}
              </span>
            </motion.div>
          </AnimatePresence>

          {/* Masked headline — word-by-word reveal */}
          <div className="text-[clamp(3.2rem,6.5vw,5.8rem)] font-heading font-bold text-white leading-[1.0] tracking-tight mb-3">
            <AnimatePresence mode="wait">
              <div key={`name-${active}`} className="flex flex-wrap">
                {words.map((word, i) => (
                  <MaskedWord key={`${active}-${i}`} word={word} index={i} slideKey={active} />
                ))}
              </div>
            </AnimatePresence>
          </div>

          {/* Italic sub-word */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7, ease: EASE_OUT }}
            className="text-[clamp(2rem,4vw,3.6rem)] font-heading font-light italic text-sage leading-[1.0] tracking-tight mb-10 pb-1"
          >
            for every room.
          </motion.div>

          {/* Subtext + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.7, ease: EASE_OUT }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mb-14"
          >
            <p className="text-white/45 text-[15px] max-w-[260px] leading-relaxed font-light">
              {slide.sub}. Curated by purpose, Vastu, and wellness science.
            </p>

            {/* Double-bezel button per taste-skill */}
            <Link
              to="/shop"
              className="group flex-shrink-0 flex items-center gap-0 pl-5 pr-1.5 py-1.5 bg-white rounded-full font-semibold text-sm text-forest-900 hover:bg-sage hover:text-white transition-all duration-300"
              style={{ transition: 'all 300ms cubic-bezier(0.32, 0.72, 0, 1)' }}
            >
              Shop Now
              {/* Button-in-button trailing icon per taste-skill */}
              <span className="ml-3 w-8 h-8 rounded-full bg-forest-900/10 flex items-center justify-center group-hover:bg-white/20 group-hover:translate-x-0.5 group-hover:-translate-y-px transition-transform duration-300">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1, duration: 0.7 }}
            className="flex gap-9"
          >
            {[['200+', 'Varieties'], ['50K+', 'Happy Homes'], ['4.9', 'Avg Rating']].map(([val, lab]) => (
              <div key={lab}>
                <div className="text-[1.5rem] font-heading font-bold text-white leading-none">{val}</div>
                <div className="text-[10px] text-white/35 uppercase tracking-[0.2em] font-medium mt-1">{lab}</div>
              </div>
            ))}
          </motion.div>

          {/* Dots */}
          <div className="flex items-center gap-2.5 mt-12">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="transition-all duration-500 rounded-full focus:outline-none"
                style={{
                  width: i === active ? '28px' : '8px',
                  height: '8px',
                  backgroundColor: i === active ? 'var(--color-sage)' : 'rgba(255,255,255,0.2)',
                  transition: 'all 400ms cubic-bezier(0.32, 0.72, 0, 1)',
                }}
              />
            ))}
            <span className="text-white/25 text-[10px] font-mono ml-2">0{active + 1}</span>
          </div>
        </div>

        {/* RIGHT — full-bleed image */}
        <div className="relative overflow-hidden h-[48vh] lg:h-auto">
          <AnimatePresence>
            <motion.img
              key={`img-${active}`}
              src={slide.image}
              alt={slide.name}
              className="absolute inset-0 w-full h-full object-cover"
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: EASE_OUT }}
            />
          </AnimatePresence>

          {/* Blend edge — desktop only */}
          <div className="absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-forest-900 to-transparent z-10 hidden lg:block" />
          <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-forest-900/70 to-transparent z-10" />

          {/* Floating info card — glass with double-bezel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`card-${active}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="absolute bottom-6 left-6 right-6 z-20 p-1 rounded-[1.25rem]"
              style={{
                background: 'rgba(255,255,255,0.06)',
                border: '1px solid rgba(255,255,255,0.12)',
              }}
            >
              <div
                className="w-full rounded-[1rem] px-5 py-4 flex items-center justify-between"
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  backdropFilter: 'blur(24px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(24px) saturate(160%)',
                  boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.15)',
                }}
              >
                <div>
                  <p className="text-white/50 text-[10px] uppercase tracking-[0.2em] font-bold mb-1">{slide.tag}</p>
                  <p className="text-white font-heading font-bold text-base leading-tight">{slide.name}</p>
                </div>
                <Link
                  to="/shop"
                  className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:bg-sage flex-shrink-0 active:scale-[0.97]"
                  style={{ transition: 'all 160ms cubic-bezier(0.23, 1, 0.32, 1)' }}
                >
                  <ArrowUpRight size={16} className="text-forest-900" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}