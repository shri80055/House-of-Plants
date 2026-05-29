/**
 * ABOUT — Full parallax redesign
 * Sections:
 * 1. Hero — GSAP parallax image (image scrolls slower than page)
 * 2. Mission — sticky text + horizontal-reveal image (scrub)
 * 3. Numbers — counter strip with stagger
 * 4. Story timeline — alternating with GSAP clip-path wipe reveals
 * 5. Values — bento grid with stagger
 * 6. Team — horizontal scroll-hijack (GSAP HorizontalPan)
 * 7. CTA — glass card + ambient glow
 *
 * Rules:
 * - min-h-[100dvh] not h-screen
 * - useScroll/useTransform for framer parallax (never window.addEventListener)
 * - GSAP only for pin/scrub — isolated in useEffect with ctx.revert() cleanup
 * - prefers-reduced-motion gate on all GSAP
 * - useMotionValue for cursor, spring for organic feel
 * - custom cubic-bezier, never ease-in-out
 * - No em-dashes, no Inter, no centered hero
 */
import React, { useEffect, useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Leaf, Heart, ShieldCheck, Recycle, ArrowUpRight, Wind, Sun, Sprout } from 'lucide-react';

import hero2  from '../Image/hero2.jpg';
import ban1   from '../Image/ban1.jpg';
import ban2   from '../Image/ban2.jpg';
import ban3   from '../Image/ban3.jpg';
import cate1  from '../Image/cate1.jpg';
import cate2  from '../Image/cate2.jpg';
import cate3  from '../Image/cate3.jpg';
import pexels1 from '../Image/hero1.jpg';
import pexels2 from '../Image/hero2.jpg';
import linh   from '../Image/hero3.jpg';

gsap.registerPlugin(ScrollTrigger);

// ── Easings ──────────────────────────────────────────────────────────────────
const EASE_OUT    = [0.23, 1, 0.32, 1];
const EASE_DRAWER = [0.32, 0.72, 0, 1];

// ── word-mask stagger ────────────────────────────────────────────────────────
const MaskWord = ({ word, i, color }) => (
  <span className="inline-block overflow-hidden" style={{ marginRight: '0.25em' }}>
    <motion.span
      className="inline-block"
      custom={i}
      initial={{ y: '110%', opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.75, ease: EASE_OUT, delay: i * 0.06 }}
      style={{ color }}
    >
      {word}
    </motion.span>
  </span>
);

// ── Stat counter card ────────────────────────────────────────────────────────
const StatCard = ({ value, label, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.1, duration: 0.65, ease: EASE_OUT }}
    className="flex flex-col items-center text-center py-10 border-r border-white/10 last:border-0"
  >
    <span className="text-[clamp(3rem,5vw,4.5rem)] font-heading font-bold text-white leading-none tracking-tight">
      {value}
    </span>
    <span className="text-white/40 text-xs uppercase tracking-[0.22em] font-semibold mt-3">{label}</span>
  </motion.div>
);

// ── Timeline item ────────────────────────────────────────────────────────────
const TimelineItem = ({ year, title, desc, image, flip, i }) => {
  const ref = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      // clip-path wipe reveal on scroll
      gsap.fromTo(imgRef.current,
        { clipPath: flip ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );
      // subtle image parallax
      gsap.to(imgRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [flip]);

  return (
    <div
      ref={ref}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-0 items-center ${flip ? 'lg:flex lg:flex-row-reverse' : ''}`}
    >
      {/* Image side */}
      <div className="relative h-[55vh] overflow-hidden">
        <img
          ref={imgRef}
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-[115%] object-cover"
          style={{ top: '-7.5%' }}
        />
        {/* Year badge */}
        <div className="absolute top-6 left-6 z-10">
          <span className="px-4 py-2 bg-forest-900/70 backdrop-blur-md text-sage text-xs font-bold uppercase tracking-[0.2em] rounded-full border border-sage/20">
            {year}
          </span>
        </div>
      </div>

      {/* Text side */}
      <motion.div
        initial={{ opacity: 0, x: flip ? -32 : 32 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
        className="flex flex-col justify-center px-10 md:px-16 py-16 bg-white"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-sage mb-4">{year}</span>
        <h3 className="text-3xl md:text-4xl font-heading font-bold text-forest-900 mb-5 leading-tight">{title}</h3>
        <p className="text-forest-600 leading-relaxed text-lg max-w-md">{desc}</p>
      </motion.div>
    </div>
  );
};

// ── Values bento cell ────────────────────────────────────────────────────────
const ValueCell = ({ icon: Icon, title, desc, span, bg, ic, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: i * 0.08, duration: 0.65, ease: EASE_OUT }}
    className={`rounded-[2rem] p-8 flex flex-col justify-between ${span} ${bg} group cursor-default`}
    style={{ minHeight: '220px' }}
    whileHover={{ y: -4 }}
    // CSS transition not keyframes — interruptible
  >
    <motion.div
      className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${ic}`}
      whileHover={{ rotate: [0, -8, 8, 0] }}
      transition={{ type: 'spring', stiffness: 280, damping: 14 }}
    >
      <Icon size={26} />
    </motion.div>
    <div>
      <h4 className="font-heading font-bold text-forest-900 text-xl mb-2 leading-tight group-hover:text-sage-dark" style={{ transition: 'color 200ms cubic-bezier(0.23,1,0.32,1)' }}>
        {title}
      </h4>
      <p className="text-forest-600 text-sm leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

// ── Team card ────────────────────────────────────────────────────────────────
const TeamCard = ({ name, role, image, quote }) => (
  <div className="flex-shrink-0 w-[320px] md:w-[380px]">
    {/* Double-bezel card */}
    <div
      className="rounded-[2rem] p-1 h-full"
      style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
    >
      <div
        className="rounded-[calc(2rem-4px)] overflow-hidden h-full"
        style={{ background: 'rgba(255,255,255,0.05)', boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.1)' }}
      >
        <div className="relative h-72 overflow-hidden">
          <img src={image} alt={name} className="absolute inset-0 w-full h-full object-cover scale-105 hover:scale-100" style={{ transition: 'transform 700ms cubic-bezier(0.32,0.72,0,1)' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 to-transparent" />
        </div>
        <div className="p-6">
          <p className="text-white font-heading font-bold text-lg leading-tight">{name}</p>
          <p className="text-sage text-xs font-semibold uppercase tracking-[0.18em] mt-1 mb-4">{role}</p>
          <p className="text-white/50 text-sm leading-relaxed italic">"{quote}"</p>
        </div>
      </div>
    </div>
  </div>
);

// ═══════════════════════════════════════════════════════════════════════════
export default function About() {
  const shouldReduce = useReducedMotion();

  // ── Hero parallax refs ──────────────────────────────────────────────────
  const heroRef    = useRef(null);
  const heroImgRef = useRef(null);

  // ── Mission sticky section ──────────────────────────────────────────────
  const missionRef  = useRef(null);
  const missionImgRef = useRef(null);

  // ── Team horizontal scroll ──────────────────────────────────────────────
  const teamWrap  = useRef(null);
  const teamTrack = useRef(null);

  // ── Floating leaf parallax (framer, not GSAP — simple, no pin needed) ──
  const leafRef = useRef(null);
  const { scrollYProgress: leafScroll } = useScroll({ target: leafRef, offset: ['start end', 'end start'] });
  const leafY = useTransform(leafScroll, [0, 1], shouldReduce ? ['0%', '0%'] : ['-12%', '12%']);

  // ── GSAP setup ──────────────────────────────────────────────────────────
  useEffect(() => {
    if (shouldReduce) return;

    const ctx = gsap.context(() => {

      // 1. Hero image parallax — image moves up slower than page scroll
      gsap.to(heroImgRef.current, {
        yPercent: 28,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      // 2. Mission section — sticky pin + image clip-path reveal
      ScrollTrigger.create({
        trigger: missionRef.current,
        start: 'top top',
        end: '+=100%',
        pin: true,
        pinSpacing: true,
      });

      gsap.fromTo(missionImgRef.current,
        { clipPath: 'inset(0 100% 0 0)' },
        {
          clipPath: 'inset(0 0% 0 0)',
          ease: 'none',
          scrollTrigger: {
            trigger: missionRef.current,
            start: 'top top',
            end: '+=100%',
            scrub: 1,
          },
        }
      );

      // 3. Team horizontal scroll hijack
      if (teamWrap.current && teamTrack.current) {
        const distance = teamTrack.current.scrollWidth - window.innerWidth;
        gsap.to(teamTrack.current, {
          x: -distance,
          ease: 'none',
          scrollTrigger: {
            trigger: teamWrap.current,
            start: 'top top',
            end: () => `+=${distance}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

    });

    return () => ctx.revert();
  }, [shouldReduce]);

  // ── Story timeline data ─────────────────────────────────────────────────
  const timeline = [
    { year: '2020', title: 'The Seed of an Idea', desc: 'It started in a tiny apartment in Bengaluru. A single Pothos on a windowsill. Founder Aryan Mehta noticed his stress levels dropped every time he watered it. He started researching. Three months later, he had 40 plants and a business plan.', image: pexels1, flip: false },
    { year: '2022', title: 'Roots Go Deeper',      desc: 'After partnering with 12 local nurseries across Karnataka and Maharashtra, House of Plants launched with 80 curated varieties. Every plant was hand-chosen for its wellness properties, Vastu alignment, and visual character.', image: ban1,    flip: true  },
    { year: '2023', title: 'Growing the Jungle',   desc: 'We shipped to 50,000 homes across 200 cities. The 7-Day Health Guarantee became our promise. Our WhatsApp care community hit 15,000 members who share growing stories, rescue tips, and propagation secrets.', image: cate2,   flip: false },
    { year: '2024', title: 'The Wellness Platform', desc: 'Today we are more than a plant store. We are a nature-wellness platform. Our curation engine matches plants to spaces, lifestyles, and purposes, guided by science, Vastu, and the belief that nature belongs in every home.', image: linh,    flip: true  },
  ];

  const values = [
    { icon: Leaf,       title: 'Premium Quality',  desc: 'Every plant is hand-selected from partnered local nurseries using strict health and visual criteria.',        span: 'lg:col-span-1', bg: 'bg-white border border-forest-100',      ic: 'bg-forest-50 text-forest-700' },
    { icon: Heart,      title: 'Wellness First',   desc: 'We curate for air quality, sleep, focus, and mood, not just aesthetics.',                                   span: 'lg:col-span-1', bg: 'bg-forest-900 text-white',                ic: 'bg-white/10 text-white'       },
    { icon: ShieldCheck,title: 'Expert Support',   desc: 'Lifelong plant care guidance, WhatsApp access to botanists, and a 7-Day Health Guarantee on every order.', span: 'lg:col-span-2', bg: 'bg-sage/10 border border-sage/20',       ic: 'bg-sage/20 text-sage-dark'    },
    { icon: Recycle,    title: 'Sustainability',   desc: '100% plastic-free packaging. Every box is biodegradable and every shipment plants one tree.',               span: 'lg:col-span-1', bg: 'bg-beige border border-beige',           ic: 'bg-white text-gold'           },
    { icon: Wind,       title: 'Science-Backed',   desc: 'Every wellness claim is backed by peer-reviewed studies, from NASA air research to cortisol studies.',       span: 'lg:col-span-1', bg: 'bg-forest-50 border border-forest-100',  ic: 'bg-white text-forest-600'    },
  ];

  const team = [
    { name: 'Aryan Mehta',   role: 'Founder & CEO',          image: ban2,    quote: 'Every plant we ship carries a piece of calm we desperately need.' },
    { name: 'Priya Kapoor',  role: 'Head of Curation',       image: cate1,   quote: 'I spend my days matching personalities to plants. Best job on earth.' },
    { name: 'Dr. Riya Shah', role: 'Wellness Botanist',      image: cate3,   quote: 'The science of plant wellness is just beginning. We are at the frontier.' },
    { name: 'Anil Verma',    role: 'Vastu Consultant',       image: ban3,    quote: 'A well-placed plant is a conversation between energy and architecture.' },
    { name: 'Sneha Nair',    role: 'Head of Sustainability', image: pexels2, quote: 'Zero-plastic by 2025 is not a goal, it is the baseline.' },
  ];

  return (
    <div className="bg-offwhite overflow-x-hidden">

      {/* ── 1. HERO ── parallax image behind text ────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-[100dvh] bg-forest-900 flex flex-col justify-end overflow-hidden"
      >
        {/* Parallax image — GSAP moves yPercent on scroll */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            ref={heroImgRef}
            src={hero2}
            alt="House of Plants"
            className="absolute inset-0 w-full h-full object-cover opacity-45 scale-110 origin-top"
          />
        </div>

        {/* Grain */}
        <div
          className="fixed inset-0 z-[60] pointer-events-none opacity-[0.025]"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundRepeat: 'repeat', backgroundSize: '128px' }}
        />

        {/* Gradient fade */}
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/30 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-r from-forest-900/70 via-transparent to-transparent z-10" />

        {/* Text — bottom-left editorial */}
        <div className="relative z-20 px-8 md:px-16 pb-20 md:pb-24 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-sage/30 text-sage text-[10px] font-bold uppercase tracking-[0.22em] rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sage animate-pulse" />
            Est. 2020 - Bengaluru
          </motion.div>

          <h1 className="font-heading font-bold text-white leading-[0.95] tracking-tight mb-8">
            {['Our', 'Roots,', 'Our'].map((w, i) => (
              <MaskWord key={i} word={w} i={i} color="white" />
            ))}
            <br />
            {['Mission,', 'Our'].map((w, i) => (
              <MaskWord key={i + 3} word={w} i={i + 3} color="white" />
            ))}
            {' '}
            <MaskWord word="Jungle." i={6} color="var(--color-sage)" />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.7, ease: EASE_OUT }}
            className="text-white/55 text-lg max-w-xl leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.2rem)' }}
          >
            We believe humans need nature to thrive. House of Plants is our answer to a world grown too concrete and too digital.
          </motion.p>
        </div>

        {/* Scroll cue line */}
        <motion.div
          className="absolute bottom-10 right-10 z-20 hidden md:flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <div className="w-px h-12 bg-white/15 relative overflow-hidden">
            <motion.div
              className="w-full bg-sage absolute top-0"
              style={{ height: '40%' }}
              animate={{ y: ['0%', '250%'] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>
          <span className="text-white/25 text-[9px] uppercase tracking-[0.3em] font-semibold" style={{ writingMode: 'vertical-rl' }}>
            Scroll
          </span>
        </motion.div>
      </section>

      {/* ── 2. MISSION — sticky pin + clip-path reveal ─────────────────── */}
      <section
        ref={missionRef}
        className="relative bg-white grid grid-cols-1 lg:grid-cols-2"
        style={{ minHeight: '100dvh' }}
      >
        {/* Left: text — pinned while right image reveals */}
        <div className="relative z-10 flex flex-col justify-center px-10 md:px-20 py-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: EASE_OUT }}
            className="text-[clamp(2.4rem,4vw,3.6rem)] font-heading font-bold text-forest-900 leading-[1.05] tracking-tight mb-8"
          >
            More Than<br />
            <em className="font-light text-sage not-italic">Just a Plant Store</em>
          </motion.h2>

          {[
            'Founded in 2020, House of Plants began with one belief: humans need a connection to nature to thrive. We live in increasingly concrete and digital worlds, leading to stress, burnout, and disconnectedness.',
            'We curate plants not just for their aesthetic appeal, but for their specific abilities to purify air, boost productivity, bring positive Vastu energy, and improve mental wellbeing.',
            'Every plant in our collection is chosen by our botanists and Vastu experts. Every recommendation is backed by science. Every delivery comes with lifelong care guidance.',
          ].map((para, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.12, duration: 0.65, ease: EASE_OUT }}
              className="text-forest-600 text-lg leading-relaxed mb-5 last:mb-0"
            >
              {para}
            </motion.p>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6, ease: EASE_OUT }}
            className="mt-10"
          >
            <Link
              to="/shop"
              className="group inline-flex items-center gap-0 pl-6 pr-1.5 py-1.5 bg-forest-900 text-white rounded-full text-sm font-semibold hover:bg-sage"
              style={{ transition: 'all 280ms cubic-bezier(0.32,0.72,0,1)' }}
            >
              Explore Our Plants
              <span className="ml-3 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:translate-x-0.5 group-hover:-translate-y-px group-hover:bg-white/20" style={{ transition: 'all 200ms cubic-bezier(0.23,1,0.32,1)' }}>
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </motion.div>
        </div>

        {/* Right: image — clip-path reveals on scrub */}
        <div className="relative overflow-hidden" style={{ minHeight: '100dvh' }}>
          <img
            ref={missionImgRef}
            src={cate2}
            alt="Our Mission"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ clipPath: 'inset(0 100% 0 0)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white/20" />
        </div>
      </section>

      {/* ── 3. NUMBERS STRIP ──────────────────────────────────────────────── */}
      <section className="bg-forest-900 py-4">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {[
              { value: '200+',  label: 'Plant Varieties'   },
              { value: '50K+',  label: 'Homes Greened'     },
              { value: '98%',   label: 'Happy Customers'   },
              { value: '4.9',   label: 'Average Rating'    },
            ].map((s, i) => <StatCard key={s.label} {...s} i={i} />)}
          </div>
        </div>
      </section>

      {/* ── 4. STORY TIMELINE ─────────────────────────────────────────────── */}
      <section className="bg-offwhite overflow-hidden">
        {/* Section header */}
        <div className="container mx-auto px-8 md:px-16 py-24 pb-0">
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: '100%', opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="text-[clamp(2.8rem,5vw,5rem)] font-heading font-bold text-forest-900 leading-[1.0] tracking-tight"
            >
              How We Grew
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6, ease: EASE_OUT }}
            className="text-forest-500 text-lg mt-4 max-w-lg leading-relaxed"
          >
            Four years. One apartment. 50,000 homes. This is our story.
          </motion.p>
        </div>

        {/* Timeline items */}
        <div className="mt-16">
          {timeline.map((item, i) => (
            <TimelineItem key={item.year} {...item} i={i} />
          ))}
        </div>
      </section>

      {/* ── 5. VALUES BENTO ───────────────────────────────────────────────── */}
      <section className="py-28 bg-white overflow-hidden">
        <div className="container mx-auto px-8 md:px-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE_OUT }}
              className="text-[clamp(2.4rem,4vw,3.5rem)] font-heading font-bold text-forest-900 leading-[1.05] tracking-tight"
            >
              What We<br />
              <em className="font-light text-sage not-italic">Stand For</em>
            </motion.h2>
          </div>

          {/* Bento: 3 cols — exact 5 cells, no empty ones */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <ValueCell key={v.title} {...v} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── 6. TEAM — GSAP horizontal scroll hijack ───────────────────────── */}
      <section
        ref={teamWrap}
        className="relative overflow-hidden bg-forest-900"
        style={{ minHeight: '100dvh' }}
      >
        <div
          ref={teamTrack}
          className="flex items-center gap-6 px-16"
          style={{ height: '100dvh', width: 'max-content' }}
        >
          {/* Heading card */}
          <div className="flex-shrink-0 w-[380px] flex flex-col justify-center pr-10">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-[10px] font-bold uppercase tracking-[0.25em] text-sage mb-4"
            >
              The People
            </motion.p>
            <h2 className="text-5xl font-heading font-bold text-white leading-[1.0] tracking-tight mb-6">
              Meet Our<br />
              <em className="font-light text-sage not-italic">Plant Family</em>
            </h2>
            <p className="text-white/40 text-base leading-relaxed">
              Botanists, Vastu experts, sustainability champions, and plant obsessives. The humans behind every healthy delivery.
            </p>
            <div className="mt-10 w-12 h-px bg-sage/40" />
            <p className="text-white/25 text-[10px] uppercase tracking-[0.25em] mt-3 font-semibold">Scroll right</p>
          </div>

          {/* Team cards */}
          {team.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}

          {/* End spacer */}
          <div className="flex-shrink-0 w-24" />
        </div>
      </section>

      {/* ── 7. CLOSING CTA ────────────────────────────────────────────────── */}
      <section ref={leafRef} className="py-28 bg-offwhite overflow-hidden relative">
        {/* Ambient parallax leaf shape */}
        <motion.div
          style={{ y: leafY }}
          className="absolute -right-32 top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.04] pointer-events-none bg-forest-900"
        />

        <div className="container mx-auto px-8 md:px-16">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
              className="w-20 h-20 bg-forest-900 rounded-3xl flex items-center justify-center mx-auto mb-10"
            >
              <Sprout size={34} className="text-sage" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.75, ease: EASE_OUT }}
              className="text-[clamp(2.5rem,4.5vw,4rem)] font-heading font-bold text-forest-900 leading-[1.0] tracking-tight mb-6"
            >
              Ready to Green<br />
              <em className="font-light text-sage not-italic">Your Space?</em>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.65, ease: EASE_OUT }}
              className="text-forest-500 text-lg leading-relaxed mb-12 max-w-xl mx-auto"
            >
              Shop 200+ plants curated for wellness, Vastu, and beauty. Free shipping. 7-Day Guarantee. Lifelong care support.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: EASE_OUT }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/shop"
                className="group inline-flex items-center gap-0 pl-7 pr-2 py-2 bg-forest-900 text-white rounded-full font-semibold text-base hover:bg-sage"
                style={{ transition: 'all 300ms cubic-bezier(0.32,0.72,0,1)' }}
              >
                Shop All Plants
                <span className="ml-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 group-hover:translate-x-0.5 group-hover:-translate-y-px" style={{ transition: 'all 200ms cubic-bezier(0.23,1,0.32,1)' }}>
                  <ArrowUpRight size={17} />
                </span>
              </Link>
              <Link
                to="/contact"
                className="px-7 py-3 rounded-full font-semibold text-base text-forest-900 border-2 border-forest-900 hover:bg-forest-900 hover:text-white"
                style={{ transition: 'all 280ms cubic-bezier(0.32,0.72,0,1)' }}
              >
                Talk to Our Team
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

    </div>
  );
}