import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: 'The Ultimate Guide to Watering Your Indoor Plants',
    excerpt: 'Overwatering is the most common way to kill an indoor plant. Learn the perfect balance.',
    image: 'https://images.unsplash.com/photo-1416879598555-220b8fdf6b3b?auto=format&fit=crop&q=80&w=800',
    date: 'May 12, 2026',
    author: 'Sarah Jenkins',
    category: 'Watering'
  },
  {
    id: 2,
    title: '5 Best Air-Purifying Plants for Your Bedroom',
    excerpt: 'Improve your sleep quality and breathe easier with these natural air purifiers.',
    image: 'https://images.unsplash.com/photo-1536882240095-0379873feb4e?auto=format&fit=crop&q=80&w=800',
    date: 'May 8, 2026',
    author: 'Dr. Emily Chen',
    category: 'Wellness'
  },
  {
    id: 3,
    title: 'How to Propagate Your Monstera Deliciosa',
    excerpt: 'Turn one plant into many! A step-by-step guide to water propagation.',
    image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=800',
    date: 'May 3, 2026',
    author: 'Mark Rivera',
    category: 'Propagation'
  },
  {
    id: 4,
    title: 'Lighting 101: What "Bright Indirect Light" Actually Means',
    excerpt: 'Demystifying the most common and confusing plant care instruction.',
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800',
    date: 'April 28, 2026',
    author: 'Sarah Jenkins',
    category: 'Light'
  }
];

const Blog = () => {
  return (
    <div className="bg-offwhite min-h-screen pb-24">
      {/* Header */}
      <div className="bg-forest-900 text-white pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-light/20 rounded-l-full blur-3xl" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Plant Care Journal</h1>
          <p className="text-forest-100 text-lg">Expert tips, tricks, and guides to help your indoor jungle thrive.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {blogPosts.map((post, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={post.id}
              className="bg-white rounded-[2rem] overflow-hidden border border-forest-50 shadow-sm group hover:shadow-float transition-all duration-500 flex flex-col"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-forest-900 shadow-sm">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex items-center space-x-4 text-xs text-forest-500 mb-4 font-medium">
                  <span className="flex items-center"><Calendar size={14} className="mr-1" /> {post.date}</span>
                  <span className="flex items-center"><User size={14} className="mr-1" /> {post.author}</span>
                </div>
                <h2 className="text-2xl font-heading font-bold text-forest-900 mb-3 group-hover:text-sage transition-colors">
                  {post.title}
                </h2>
                <p className="text-forest-600 mb-6 flex-1">{post.excerpt}</p>
                <Link to="#" className="inline-flex items-center font-medium text-forest-900 hover:text-sage transition-colors">
                  Read Article <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
