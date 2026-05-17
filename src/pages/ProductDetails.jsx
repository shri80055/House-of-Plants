import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';
import { usePlants } from '../context/PlantContext';
import { ArrowLeft, Minus, Plus, Heart, Share2, Star, CheckCircle, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductDetails = () => {
  const { id } = useParams();
  const { plants } = usePlants();
  const plant = plants.find(p => p.id === parseInt(id));
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const { addToCart } = useCart();
  const navigate = useNavigate();

  if (!plant) return <div className="min-h-screen flex items-center justify-center">Plant not found</div>;

  const tabs = [
    { id: 'description', label: 'Description' },
    { id: 'care', label: 'Care Guide' },
    { id: 'benefits', label: 'Benefits & Vastu' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-offwhite min-h-screen pb-24"
    >
      <div className="container mx-auto px-4 md:px-8 pt-8">
        {/* Breadcrumb */}
        <Link to="/shop" className="inline-flex items-center text-forest-700 hover:text-sage transition-colors mb-8 font-medium">
          <ArrowLeft size={20} className="mr-2" /> Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Gallery Section */}
          <div className="relative">
            <div className="sticky top-32 rounded-[3rem] overflow-hidden bg-forest-50 aspect-square">
              {/* Badges */}
              <div className="absolute top-8 left-8 z-10 flex flex-col space-y-3">
                {plant.badges.map(badge => (
                  <span key={badge} className="bg-white/80 backdrop-blur-md text-forest-900 px-4 py-2 rounded-full text-sm font-semibold shadow-soft">
                    {badge}
                  </span>
                ))}
              </div>
              <div className="absolute top-8 right-8 z-10 flex space-x-3">
                <button className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-forest-900 hover:text-red-500 hover:bg-white transition-all shadow-soft">
                  <Heart size={20} />
                </button>
                <button className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-forest-900 hover:text-sage hover:bg-white transition-all shadow-soft">
                  <Share2 size={20} />
                </button>
              </div>

              <Swiper
                modules={[Pagination, Navigation, EffectFade]}
                effect="fade"
                pagination={{ clickable: true }}
                navigation
                className="w-full h-full"
              >
                {plant.images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img src={img} alt={`${plant.name} ${index + 1}`} className="w-full h-full object-cover mix-blend-multiply" />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>

          {/* Product Info Section */}
          <div className="pt-4 md:pt-10">
            {/* Header */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex text-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className={i < Math.floor(plant.rating) ? 'fill-gold' : 'fill-transparent'} />
                  ))}
                </div>
                <span className="text-forest-700 text-sm font-medium">({plant.reviews} reviews)</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-forest-900 mb-2">{plant.name}</h1>
              <p className="text-xl text-sage-dark font-medium mb-6">"{plant.personality}"</p>
              
              <div className="flex items-center space-x-4">
                <span className="text-4xl font-bold text-forest-900">${plant.price.toFixed(2)}</span>
                <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-bold rounded-full">In Stock</span>
              </div>
            </motion.div>

            {/* Perfect For */}
            <div className="mb-8 p-4 bg-white rounded-2xl border border-forest-50 shadow-sm flex items-center space-x-4">
              <div className="w-12 h-12 bg-beige rounded-full flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={24} className="text-forest-800" />
              </div>
              <div>
                <p className="text-forest-900 font-semibold mb-1">Perfect For:</p>
                <p className="text-forest-600 text-sm">{plant.perfectFor.join(', ')}</p>
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-12"
            >
              <div className="flex items-center justify-between border border-forest-200 rounded-2xl px-4 py-3 bg-white sm:w-1/3">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-forest-500 hover:text-forest-900 hover:bg-forest-50 rounded-full transition-colors"
                >
                  <Minus size={20} />
                </button>
                <span className="text-xl font-semibold text-forest-900 w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-forest-500 hover:text-forest-900 hover:bg-forest-50 rounded-full transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>
              
              <button 
                onClick={() => { addToCart(plant, quantity); navigate('/cart'); }}
                className="flex-1 bg-forest-900 hover:bg-forest-800 text-white py-4 rounded-2xl font-medium transition-colors text-lg shadow-float flex items-center justify-center"
              >
                Add to Cart - ${(plant.price * quantity).toFixed(2)}
              </button>
            </motion.div>

            {/* Tabs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className="flex space-x-8 border-b border-forest-100 mb-8 relative">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-4 text-lg font-heading font-medium transition-colors relative ${
                      activeTab === tab.id ? 'text-forest-900' : 'text-forest-400 hover:text-forest-700'
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <motion.div 
                        layoutId="activeTab" 
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-forest-900" 
                      />
                    )}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="min-h-[300px]">
                <AnimatePresence mode="wait">
                  {activeTab === 'description' && (
                    <motion.div
                      key="description"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="text-forest-700 leading-relaxed space-y-6 text-lg"
                    >
                      <p>{plant.description}</p>
                      <ul className="space-y-3">
                        <li className="flex items-center space-x-3"><CheckCircle size={20} className="text-sage" /> <span>Nursery pot included</span></li>
                        <li className="flex items-center space-x-3"><CheckCircle size={20} className="text-sage" /> <span>Premium soil mix</span></li>
                        <li className="flex items-center space-x-3"><CheckCircle size={20} className="text-sage" /> <span>Detailed care instructions</span></li>
                      </ul>
                    </motion.div>
                  )}
                  {activeTab === 'care' && (
                    <motion.div
                      key="care"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-white p-6 rounded-2xl shadow-sm border border-forest-50">
                        <h4 className="font-heading font-bold text-forest-900 mb-2 text-lg">💧 Watering</h4>
                        <p className="text-forest-700">{plant.care.water}</p>
                      </div>
                      <div className="bg-white p-6 rounded-2xl shadow-sm border border-forest-50">
                        <h4 className="font-heading font-bold text-forest-900 mb-2 text-lg">☀️ Light</h4>
                        <p className="text-forest-700">{plant.care.light}</p>
                      </div>
                      <div className="bg-white p-6 rounded-2xl shadow-sm border border-forest-50">
                        <h4 className="font-heading font-bold text-forest-900 mb-2 text-lg">🛠️ Maintenance</h4>
                        <p className="text-forest-700">{plant.care.maintenance}</p>
                      </div>
                    </motion.div>
                  )}
                  {activeTab === 'benefits' && (
                    <motion.div
                      key="benefits"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="bg-beige-light p-6 rounded-2xl">
                        <h4 className="font-heading font-bold text-forest-900 mb-3 text-xl flex items-center">✨ Vastu & Positive Energy</h4>
                        <p className="text-forest-800 leading-relaxed">{plant.vastu}</p>
                      </div>
                      <div className="bg-forest-50 p-6 rounded-2xl">
                        <h4 className="font-heading font-bold text-forest-900 mb-3 text-xl flex items-center">📍 Best Placement</h4>
                        <p className="text-forest-800 leading-relaxed">{plant.placement}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetails;
