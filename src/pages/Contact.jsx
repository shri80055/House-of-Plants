import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Message sent! We\'ll get back to you within 24 hours.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="bg-offwhite min-h-screen pb-24">
      {/* Header */}
      <div className="bg-forest-900 text-white pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-sage-light/20 rounded-l-full blur-3xl" />
        <div className="container mx-auto relative z-10 text-center max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">Get In Touch</h1>
          <p className="text-forest-100 text-lg">Have a question about plant care, orders, or partnerships? We'd love to hear from you.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-12 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-forest-50 shadow-sm">
              <h3 className="text-xl font-heading font-bold text-forest-900 mb-6">Contact Information</h3>
              <div className="space-y-6">
                {[
                  { icon: <Mail size={20} />, title: 'Email', value: 'hello@houseofplants.com' },
                  { icon: <Phone size={20} />, title: 'Phone', value: '+91 98765 43210' },
                  { icon: <MapPin size={20} />, title: 'Address', value: '42 Green Valley Road, Bangalore, India' },
                  { icon: <Clock size={20} />, title: 'Hours', value: 'Mon-Sat: 9AM - 7PM IST' },
                ].map((item) => (
                  <div key={item.title} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-forest-50 rounded-xl flex items-center justify-center text-sage-dark flex-shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-forest-500 mb-1">{item.title}</p>
                      <p className="text-forest-900 font-medium">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-forest-900 text-white p-8 rounded-3xl shadow-sm">
              <h3 className="text-lg font-heading font-bold mb-3">Quick Help</h3>
              <p className="text-forest-200 text-sm mb-6">Need immediate assistance with your order?</p>
              <a href="#" className="inline-flex items-center px-5 py-2.5 bg-white/10 border border-white/20 text-white rounded-full text-sm font-medium hover:bg-white/20 transition-colors">
                Track My Order →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-8 md:p-12 rounded-3xl border border-forest-50 shadow-sm"
            >
              <h2 className="text-2xl font-heading font-bold text-forest-900 mb-8">Send us a message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-forest-800 mb-2">Full Name</label>
                    <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="John Doe" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-forest-800 mb-2">Email</label>
                    <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="john@example.com" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-2">Subject</label>
                  <input required type="text" value={formData.subject} onChange={e => setFormData({...formData, subject: e.target.value})} placeholder="How can we help?" className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-forest-800 mb-2">Message</label>
                  <textarea required rows="5" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} placeholder="Tell us more..." className="w-full px-4 py-3 bg-offwhite border border-forest-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent resize-none" />
                </div>
                <button type="submit" className="w-full bg-forest-900 text-white py-4 rounded-xl font-medium hover:bg-forest-800 transition-colors shadow-float flex items-center justify-center group">
                  <Send size={18} className="mr-2 group-hover:translate-x-1 transition-transform" /> Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
