import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, Leaf, Sparkles, ShieldCheck, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import hero1 from '../../Image/hero1.jpg';
import hero2 from '../../Image/hero2.jpg';  
import hero3 from '../../Image/hero3.jpg';

gsap.registerPlugin(ScrollTrigger);

const plantShowcase = [
  {
    name: 'Monstera Deliciosa',
    image: hero1,
    tag: 'Interior Styling',
    color: '#064e3b',
  },
  {
    name: 'Snake Plant',
    image: hero2,
    tag: 'Air Purifier',
    color: '#166534',
  },
  {
    name: 'Peace Lily',
    image: hero3,
    tag: 'Stress Relief',
    color: '#15803d',
  },
];

const Hero = () => {
  const heroRef = useRef(null);
  const blobRef = useRef(null);
  const [activePlant, setActivePlant] = useState(0);
  
  // Mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  
  // Parallax transforms based on mouse
  const cardRotateX = useTransform(springY, [-300, 300], [8, -8]);
  const cardRotateY = useTransform(springX, [-300, 300], [-8, 8]);
  const floatX = useTransform(springX, [-500, 500], [-15, 15]);
  const floatY = useTransform(springY, [-500, 500], [-15, 15]);

  useEffect(() => {
    const handleMouse = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      mouseX.set(e.clientX - rect.width / 2);
      mouseY.set(e.clientY - rect.height / 2);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  // Auto-cycle plant showcase
  useEffect(() => {
    const interval = setInterval(() => {
      setActivePlant((prev) => (prev + 1) % plantShowcase.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // GSAP scroll parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.hero-title-word', {
        yPercent: 50,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to('.hero-blob', {
        scale: 1.4,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  const textVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.3 },
    },
  };

  const wordVariants = {
    hidden: { y: 80, opacity: 0, rotateX: -40 },
    visible: {
      y: 0,
      opacity: 1,
      rotateX: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const plant = plantShowcase[activePlant];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-offwhite flex items-center"
    >
      {/* Animated Organic Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="hero-blob absolute -top-1/4 -right-1/4 w-[80vw] h-[80vw] rounded-full opacity-[0.08]"
          style={{ x: floatX, y: floatY, background: 'radial-gradient(circle, #22c55e 0%, #064e3b 70%)' }}
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="hero-blob absolute -bottom-1/3 -left-1/4 w-[60vw] h-[60vw] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #8A9A86 0%, #5D6B5A 70%)' }}
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-sage/30"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.7, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10 pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center min-h-[80vh]">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="mb-8"
            >
              <span className="inline-flex items-center py-2 px-4 rounded-full bg-forest-900/5 border border-forest-900/10 text-forest-800 text-sm font-medium">
                <Sparkles size={14} className="mr-2 text-gold" />
                Premium Plant Boutique — Since 2024
              </span>
            </motion.div>

            {/* Title with word-by-word reveal */}
            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-forest-900 leading-[1.05] mb-8"
              style={{ perspective: '600px' }}
              variants={textVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="overflow-hidden">
                <motion.span className="hero-title-word block" variants={wordVariants}>
                  Bring Nature,
                </motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span className="hero-title-word block italic font-light text-sage" variants={wordVariants}>
                  Positivity &amp;
                </motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.span className="hero-title-word block" variants={wordVariants}>
                  Wellness Home.
                </motion.span>
              </div>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg md:text-xl text-forest-600 font-light max-w-lg mb-12 leading-relaxed"
            >
              Curated plants based on aesthetics, Vastu, mood, and wellness — designed to elevate your space and spirit.
            </motion.p>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              <Link
                to="/shop"
                className="group relative px-8 py-4 bg-forest-900 text-white rounded-full font-medium text-lg overflow-hidden shadow-float text-center"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Explore Collection
                  <motion.span
                    className="ml-2 inline-block"
                    animate={{ x: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  >
                    →
                  </motion.span>
                </span>
                <div className="absolute inset-0 bg-sage scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500" />
              </Link>
              <Link
                to="/about"
                className="px-8 py-4 border-2 border-forest-900/15 text-forest-900 rounded-full font-medium text-lg hover:bg-forest-900/5 transition-colors text-center"
              >
                Our Story
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="flex gap-12"
            >
              {[
                { value: '200+', label: 'Plant Varieties' },
                { value: '50K+', label: 'Happy Homes' },
                { value: '4.9', label: 'Customer Rating' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-forest-900 font-heading">{stat.value}</div>
                  <div className="text-sm text-forest-500 font-medium">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Interactive 3D Plant Showcase */}
          <div className="order-1 lg:order-2 flex justify-center items-center relative">
            <motion.div
              className="relative w-[340px] h-[440px] md:w-[420px] md:h-[540px]"
              style={{
                perspective: '1200px',
                rotateX: cardRotateX,
                rotateY: cardRotateY,
              }}
            >
              {/* Decorative ring */}
              <motion.div
                className="absolute -inset-8 rounded-[4rem] border-2 border-dashed border-forest-200/40"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              />

              {/* Main Plant Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePlant}
                  initial={{ opacity: 0, scale: 0.9, rotateY: 30 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  exit={{ opacity: 0, scale: 0.9, rotateY: -30 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 rounded-[2.5rem] overflow-hidden shadow-float bg-white border border-forest-50"
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay on bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-900/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full mb-3 border border-white/20">
                      {plant.tag}
                    </span>
                    <h3 className="text-2xl font-heading font-bold text-white">{plant.name}</h3>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Floating info cards that orbit */}
              <motion.div
                className="absolute -right-6 top-16 glass rounded-2xl p-3 flex items-center space-x-3 z-20 shadow-float"
                style={{ x: floatX, y: floatY }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div className="w-10 h-10 rounded-xl bg-forest-100 flex items-center justify-center text-forest-700">
                  <Wind size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-forest-900">Air Purifying</p>
                  <p className="text-[10px] text-forest-600">NASA Certified</p>
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-8 bottom-28 glass rounded-2xl p-3 flex items-center space-x-3 z-20 shadow-float"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="w-10 h-10 rounded-xl bg-beige flex items-center justify-center text-gold">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-xs font-bold text-forest-900">Vastu Positive</p>
                  <p className="text-[10px] text-forest-600">Expert Verified</p>
                </div>
              </motion.div>

              {/* Plant selector dots */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-30">
                {plantShowcase.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActivePlant(index)}
                    className={`rounded-full transition-all duration-500 ${
                      index === activePlant
                        ? 'w-8 h-3 bg-forest-900'
                        : 'w-3 h-3 bg-forest-300 hover:bg-forest-500'
                    }`}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-400 mb-3">
          Scroll to explore
        </span>
        <motion.div
          className="w-5 h-8 border-2 border-forest-300 rounded-full flex justify-center pt-1"
        >
          <motion.div
            className="w-1.5 h-1.5 bg-forest-400 rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
