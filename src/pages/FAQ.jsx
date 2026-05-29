import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, Search, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const faqs = [
  {
    category: 'Orders & Shipping',
    items: [
      {
        q: 'How long does delivery take?',
        a: 'Standard delivery takes 3–5 business days. We ship Monday through Saturday. For metro cities (Mumbai, Delhi, Bangalore, Hyderabad, Chennai, Pune), we often deliver in 1–2 days. Remote areas may take up to 7 days.'
      },
      {
        q: 'Is shipping free?',
        a: 'Yes! We offer free shipping on all orders above ₹999. For orders below ₹999, a flat shipping fee of ₹79 applies.'
      },
      {
        q: 'Do you ship outside India?',
        a: 'Currently, we only ship within India. International shipping is on our roadmap — subscribe to our newsletter to be the first to know when it launches.'
      },
      {
        q: 'How are plants packaged for shipping?',
        a: 'Every plant is individually wrapped in eco-friendly paper and secured in a sturdy box with biodegradable packing material. We use 100% plastic-free packaging. Tall plants are shipped bare-root or with minimal soil to prevent damage in transit.'
      },
    ]
  },
  {
    category: 'Plants & Quality',
    items: [
      {
        q: 'Are all your plants healthy and pest-free?',
        a: 'Every plant goes through a 3-stage quality check before shipping: nursery inspection, pest treatment, and a final review by our horticulturist. We guarantee you receive a healthy, pest-free plant.'
      },
      {
        q: 'What is the 7-day health guarantee?',
        a: 'If your plant arrives damaged, dead, or develops health issues within 7 days of delivery due to transit, we\'ll replace it for free — no questions asked. Simply send us a photo via WhatsApp or email.'
      },
      {
        q: 'Do plants come with pots?',
        a: 'Most plants arrive in nursery pots (grow pots). Decorative pots are sold separately in our Accessories category. Some premium bundles include a pot — check the product description for details.'
      },
      {
        q: 'What size are the plants when they arrive?',
        a: 'Plant sizes are listed on each product page. We typically describe them by pot size (4", 6", 8", 10" diameter) or height. Actual plant size may vary slightly as we work with living material.'
      },
    ]
  },
  {
    category: 'Plant Care',
    items: [
      {
        q: 'Do you provide plant care guidance?',
        a: 'Every order comes with a care card specific to your plant. We also have a detailed Plant Care Journal on our blog, and our support team is always available for plant care questions — for life, not just during the warranty period.'
      },
      {
        q: 'My new plant\'s leaves are drooping. Is it dying?',
        a: 'Probably not! Leaf droop in the first 1–2 weeks after delivery is completely normal. The plant is adjusting to its new environment (different light, humidity, and temperature). Keep it in a consistent spot, water appropriately, and it should perk up within 2 weeks.'
      },
      {
        q: 'What plants are safe for pets?',
        a: 'We tag pet-friendly plants clearly on product pages. Safe options include Spider Plants, Boston Ferns, Areca Palms, Calatheas, and most Succulents. Avoid Pothos, Peace Lily, and Monstera if you have cats or dogs.'
      },
    ]
  },
  {
    category: 'Returns & Refunds',
    items: [
      {
        q: 'Can I return a plant?',
        a: 'Due to the living nature of our products, we don\'t accept returns. However, our 7-day health guarantee covers any transit damage or quality issues. If you\'re unhappy for any reason, please reach out — we always find a resolution.'
      },
      {
        q: 'What if I ordered the wrong plant?',
        a: 'Contact us within 24 hours of placing the order. If the order hasn\'t shipped yet, we can make changes or cancel it. Once shipped, we cannot swap plants but may be able to offer a store credit.'
      },
      {
        q: 'How long do refunds take?',
        a: 'Approved refunds are processed within 2–3 business days. The amount reflects back to your original payment method within 5–7 business days depending on your bank.'
      },
    ]
  },
  {
    category: 'Account & Orders',
    items: [
      {
        q: 'Do I need an account to order?',
        a: 'No — you can checkout as a guest. However, creating an account lets you track orders, save your wishlist, view order history, and earn loyalty rewards. It takes less than a minute.'
      },
      {
        q: 'How do I track my order?',
        a: 'Once your order ships, you\'ll receive an email with a tracking link. You can also use our Order Tracking page — just enter your Order ID.'
      },
    ]
  }
];

const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className={`border rounded-2xl transition-all duration-300 ${open ? 'border-sage/40 bg-sage-light/10' : 'border-forest-100 bg-white'}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left gap-4"
      >
        <span className={`font-medium text-sm leading-snug ${open ? 'text-forest-900' : 'text-forest-800'}`}>
          {item.q}
        </span>
        <span className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${open ? 'bg-sage text-white' : 'bg-forest-50 text-forest-500'}`}>
          {open ? <Minus size={14} /> : <Plus size={14} />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-forest-600 text-sm leading-relaxed border-t border-forest-100/50 pt-4">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...faqs.map(f => f.category)];

  const filtered = faqs
    .map(section => ({
      ...section,
      items: section.items.filter(item =>
        item.q.toLowerCase().includes(search.toLowerCase()) ||
        item.a.toLowerCase().includes(search.toLowerCase())
      )
    }))
    .filter(section =>
      (activeCategory === 'All' || section.category === activeCategory) &&
      section.items.length > 0
    );

  return (
    <div className="bg-offwhite min-h-screen pb-24">
      {/* Header */}
      <div className="bg-forest-900 text-white pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-light/20 rounded-l-full blur-3xl" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-forest-100 text-lg mb-8">Everything you need to know about plants, orders, and care.</p>

            {/* Search */}
            <div className="relative max-w-lg mx-auto">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder:text-white/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 max-w-4xl mt-12">

        {/* Category filter tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-10 hide-scrollbar">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                activeCategory === cat
                  ? 'bg-forest-900 text-white'
                  : 'bg-white border border-forest-100 text-forest-700 hover:bg-forest-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ sections */}
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-heading font-bold text-forest-900 mb-2">No results found</h3>
            <p className="text-forest-600">Try different keywords or browse all categories.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="mt-4 text-sage font-medium hover:text-forest-900 transition-colors"
            >
              Clear search
            </button>
          </div>
        ) : (
          <div className="space-y-12">
            {filtered.map(section => (
              <motion.div
                key={section.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-xl font-heading font-bold text-forest-900 mb-4 flex items-center gap-2">
                  <span className="w-1.5 h-6 bg-sage rounded-full inline-block" />
                  {section.category}
                </h2>
                <div className="space-y-3">
                  {section.items.map((item, i) => (
                    <FAQItem key={i} item={item} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-forest-900 text-white rounded-3xl p-10 text-center"
        >
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-sage mx-auto mb-5">
            <MessageCircle size={28} />
          </div>
          <h2 className="text-2xl font-heading font-bold mb-3">Still have questions?</h2>
          <p className="text-forest-200 mb-8 max-w-sm mx-auto">
            Our plant experts are ready to help. We typically respond within a few hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="px-6 py-3 bg-sage hover:bg-sage-dark text-white rounded-full font-medium transition-colors"
            >
              Send us a message
            </Link>
            <a
              href="mailto:hello@houseofplants.com"
              className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full font-medium transition-colors"
            >
              hello@houseofplants.com
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FAQ;