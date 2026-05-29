import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft, Calendar, Clock, User, Tag, Share2,
  Link2, CheckCircle, BookOpen, ArrowRight
} from 'lucide-react';
import { blogPosts } from '../data/blogData';
import toast from 'react-hot-toast';

// ── Content block renderer ─────────────────────────────────────────────────
const ContentBlock = ({ block, index }) => {
  const delay = index * 0.05;

  switch (block.type) {
    case 'intro':
      return (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.5 }}
          className="text-xl text-forest-700 leading-relaxed font-light border-l-4 border-sage pl-6 py-1 mb-8"
        >
          {block.text}
        </motion.p>
      );

    case 'heading':
      return (
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.5 }}
          className="text-2xl md:text-3xl font-heading font-bold text-forest-900 mt-12 mb-5"
        >
          {block.text}
        </motion.h2>
      );

    case 'paragraph':
      return (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.5 }}
          className="text-forest-700 leading-relaxed text-lg mb-6"
        >
          {block.text}
        </motion.p>
      );

    case 'tip':
      return (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.5 }}
          className="bg-sage-light/20 border border-sage/30 rounded-2xl p-6 mb-8 flex gap-4"
        >
          <div className="w-10 h-10 bg-sage text-white rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
            <CheckCircle size={18} />
          </div>
          <div>
            <p className="text-sage-dark font-bold text-sm uppercase tracking-wider mb-1">{block.label}</p>
            <p className="text-forest-800 leading-relaxed">{block.text}</p>
          </div>
        </motion.div>
      );

    case 'list':
      return (
        <motion.ul
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay, duration: 0.5 }}
          className="space-y-3 mb-8"
        >
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-forest-700 text-lg leading-relaxed">
              <span className="w-2 h-2 bg-sage rounded-full mt-2.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </motion.ul>
      );

    default:
      return null;
  }
};

// ── Related post card ──────────────────────────────────────────────────────
const RelatedCard = ({ post }) => (
  <Link
    to={`/blog/${post.slug}`}
    className="group flex gap-4 p-4 bg-white border border-forest-50 rounded-2xl hover:shadow-soft hover:border-sage/20 transition-all duration-300"
  >
    <img
      src={post.image}
      alt={post.title}
      className="w-20 h-20 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
    />
    <div>
      <span className="text-xs font-bold text-sage uppercase tracking-wider">{post.category}</span>
      <h4 className="text-forest-900 font-heading font-semibold text-sm leading-snug mt-1 group-hover:text-sage transition-colors line-clamp-2">
        {post.title}
      </h4>
      <p className="text-forest-400 text-xs mt-2 flex items-center gap-1">
        <Clock size={11} /> {post.readTime}
      </p>
    </div>
  </Link>
);

// ── Main component ─────────────────────────────────────────────────────────
const BlogDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);

  const post = blogPosts.find(p => p.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const scrollTop = el.scrollTop || document.body.scrollTop;
      const scrollHeight = el.scrollHeight - el.clientHeight;
      setScrollProgress(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-offwhite px-4">
        <div className="text-6xl mb-6">🌿</div>
        <h1 className="text-3xl font-heading font-bold text-forest-900 mb-4">Article Not Found</h1>
        <p className="text-forest-600 mb-8">This article may have moved or no longer exists.</p>
        <Link to="/blog" className="bg-forest-900 text-white px-8 py-4 rounded-full font-medium hover:bg-forest-800 transition-colors">
          Back to Journal
        </Link>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter(p => post.relatedIds?.includes(p.id));

  const handleShare = (platform) => {
    const url = window.location.href;
    const text = `"${post.title}" — House of Plants Journal`;
    if (platform === 'twitter') window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
    if (platform === 'facebook') window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    if (platform === 'copy') {
      navigator.clipboard.writeText(url).then(() => toast.success('Link copied to clipboard!'));
    }
  };

  return (
    <div className="bg-offwhite min-h-screen">
      {/* Reading progress bar */}
      <div
        className="fixed top-0 left-0 h-0.5 bg-sage z-[200] transition-all duration-100"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Cover hero */}
      <div className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 via-forest-900/40 to-forest-900/10" />

        {/* Back button */}
        <div className="absolute top-8 left-4 md:left-8 z-10">
          <button
            onClick={() => navigate('/blog')}
            className="flex items-center gap-2 text-white/80 hover:text-white bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium border border-white/20 transition-all hover:bg-white/20"
          >
            <ArrowLeft size={16} /> Back to Journal
          </button>
        </div>

        {/* Hero content */}
        <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <span className="bg-sage text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                {post.category}
              </span>
              {post.tags.slice(1).map(tag => (
                <span key={tag} className="bg-white/10 backdrop-blur-md text-white/80 text-xs px-3 py-1.5 rounded-full border border-white/20">
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-3xl md:text-5xl font-heading font-bold text-white leading-tight mb-6 max-w-3xl"
            >
              {post.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap items-center gap-6 text-white/70 text-sm"
            >
              <div className="flex items-center gap-2">
                <img src={post.authorAvatar} alt={post.author} className="w-8 h-8 rounded-full object-cover border-2 border-white/30" />
                <span className="text-white font-medium">{post.author}</span>
                <span className="text-white/50">·</span>
                <span>{post.authorRole}</span>
              </div>
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {post.date}</span>
              <span className="flex items-center gap-1.5"><Clock size={14} /> {post.readTime}</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Body layout: article + sidebar */}
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-16">

          {/* ── Article content ── */}
          <article className="flex-1 min-w-0">
            {post.content.map((block, i) => (
              <ContentBlock key={i} block={block} index={i} />
            ))}

            {/* Tags footer */}
            <div className="mt-12 pt-8 border-t border-forest-100 flex flex-wrap gap-2">
              <span className="text-forest-500 text-sm font-medium flex items-center gap-1.5 mr-2">
                <Tag size={14} /> Tags:
              </span>
              {post.tags.map(tag => (
                <span key={tag} className="bg-forest-50 text-forest-700 text-sm px-3 py-1 rounded-full border border-forest-100">
                  {tag}
                </span>
              ))}
            </div>

            {/* Share row */}
            <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 bg-white rounded-2xl border border-forest-50 shadow-sm">
              <div className="flex items-center gap-2 text-forest-900 font-medium">
                <Share2 size={18} /> Share this article:
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => handleShare('twitter')}
                  className="flex items-center gap-2 px-4 py-2 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded-xl text-sm font-medium transition-colors border border-sky-100"
                >
                  <Share2 size={15} /> Twitter
                </button>
                <button
                  onClick={() => handleShare('facebook')}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-sm font-medium transition-colors border border-blue-100"
                >
                  <Share2 size={15} /> Facebook
                </button>
                <button
                  onClick={() => handleShare('copy')}
                  className="flex items-center gap-2 px-4 py-2 bg-forest-50 hover:bg-forest-100 text-forest-700 rounded-xl text-sm font-medium transition-colors border border-forest-100"
                >
                  <Link2 size={15} /> Copy Link
                </button>
              </div>
            </div>

            {/* Author bio */}
            <div className="mt-8 p-6 bg-white rounded-3xl border border-forest-50 shadow-sm flex gap-5">
              <img
                src={post.authorAvatar}
                alt={post.author}
                className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
              />
              <div>
                <p className="text-xs text-sage font-bold uppercase tracking-widest mb-1">Written by</p>
                <h3 className="text-forest-900 font-heading font-bold text-lg">{post.author}</h3>
                <p className="text-sage-dark text-sm font-medium mb-2">{post.authorRole}</p>
                <p className="text-forest-600 text-sm leading-relaxed">
                  An expert in plant care and indoor gardening with over a decade of experience helping people build thriving indoor gardens.
                </p>
              </div>
            </div>
          </article>

          {/* ── Sidebar ── */}
          <aside className="lg:w-72 space-y-8">

            {/* Reading progress card */}
            <div className="sticky top-28 space-y-8">
              <div className="bg-white rounded-2xl border border-forest-50 shadow-sm p-6">
                <h3 className="font-heading font-bold text-forest-900 mb-4 flex items-center gap-2">
                  <BookOpen size={16} className="text-sage" /> In This Article
                </h3>
                <div className="space-y-2">
                  {post.content
                    .filter(b => b.type === 'heading')
                    .map((block, i) => (
                      <p key={i} className="text-sm text-forest-600 hover:text-sage cursor-pointer transition-colors py-1 border-l-2 border-forest-100 hover:border-sage pl-3">
                        {block.text}
                      </p>
                    ))}
                </div>
              </div>

              {/* Related articles */}
              {relatedPosts.length > 0 && (
                <div>
                  <h3 className="font-heading font-bold text-forest-900 mb-4 flex items-center gap-2">
                    <ArrowRight size={16} className="text-sage" /> Related Articles
                  </h3>
                  <div className="space-y-3">
                    {relatedPosts.map(p => (
                      <RelatedCard key={p.id} post={p} />
                    ))}
                  </div>
                </div>
              )}

              {/* CTA card */}
              <div className="bg-forest-900 text-white rounded-2xl p-6">
                <p className="text-xs font-bold text-sage uppercase tracking-widest mb-3">New Arrivals</p>
                <h3 className="font-heading font-bold text-lg leading-snug mb-3">
                  Ready to start your green journey?
                </h3>
                <p className="text-forest-200 text-sm mb-5">
                  Explore our curated collection of air-purifying, wellness, and Vastu plants.
                </p>
                <Link
                  to="/shop"
                  className="block w-full text-center bg-sage hover:bg-sage-dark text-white py-3 rounded-xl font-medium text-sm transition-colors"
                >
                  Shop Plants →
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* More articles row */}
        <div className="mt-20 pt-12 border-t border-forest-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-heading font-bold text-forest-900">More from the Journal</h2>
            <Link to="/blog" className="text-sage font-medium hover:text-forest-900 transition-colors text-sm flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {blogPosts
              .filter(p => p.id !== post.id)
              .slice(0, 3)
              .map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={`/blog/${p.slug}`}
                    className="group block bg-white rounded-2xl overflow-hidden border border-forest-50 shadow-sm hover:shadow-float transition-all duration-400"
                  >
                    <div className="relative h-44 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
                      />
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-forest-900 text-xs font-bold px-2.5 py-1 rounded-full">
                        {p.category}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-forest-400 mb-3">
                        <span className="flex items-center gap-1"><Calendar size={11} /> {p.date}</span>
                        <span className="flex items-center gap-1"><Clock size={11} /> {p.readTime}</span>
                      </div>
                      <h3 className="font-heading font-bold text-forest-900 leading-snug group-hover:text-sage transition-colors line-clamp-2">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                </motion.div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;