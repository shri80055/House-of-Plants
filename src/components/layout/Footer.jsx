import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Share2, Camera, ArrowRight } from 'lucide-react';
// import logo from '../../Image/logo.png';
const Footer = () => {
  return (
    <footer className="bg-forest-900 text-offwhite pt-20 pb-10 border-t border-forest-800">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            
            {/* <img src={logo} alt="House of Plants Logo" className="w-auto h-16 object-contain" /> */}
            <h1 className="text-4xl font-heading font-bold text-forest-100 logo-font">House of Plants</h1>
            <p className="text-forest-100 font-light max-w-sm">
              Bringing nature, positivity, and wellness into your modern living space.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-sage transition-colors">
                <Camera size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-sage transition-colors">
                <Share2 size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-forest-800 flex items-center justify-center hover:bg-sage transition-colors">
                <Heart size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-heading font-medium text-beige mb-6">Explore</h4>
            <ul className="space-y-4 font-light text-forest-100">
              <li><Link to="/shop" className="hover:text-sage-light transition-colors">Shop Plants</Link></li>
              <li><Link to="/categories/new" className="hover:text-sage-light transition-colors">New Arrivals</Link></li>
              <li><Link to="/categories/bestsellers" className="hover:text-sage-light transition-colors">Best Sellers</Link></li>
              <li><Link to="/blog" className="hover:text-sage-light transition-colors">Plant Care Guide</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-heading font-medium text-beige mb-6">Support</h4>
            <ul className="space-y-4 font-light text-forest-100">
              <li><Link to="/contact" className="hover:text-sage-light transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-sage-light transition-colors">FAQs</Link></li>
              <li><Link to="/shipping" className="hover:text-sage-light transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/track-order" className="hover:text-sage-light transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-heading font-medium text-beige mb-6">Join the Community</h4>
            <p className="text-forest-100 font-light mb-4">
              Subscribe for plant care tips, exclusive offers, and wellness inspiration.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-forest-800 text-white px-4 py-3 rounded-l-lg outline-none w-full placeholder:text-forest-300 border border-forest-700 focus:border-sage"
              />
              <button 
                type="submit" 
                className="bg-sage hover:bg-sage-dark text-white px-4 py-3 rounded-r-lg transition-colors flex items-center justify-center"
              >
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-forest-800 flex flex-col md:flex-row justify-between items-center text-sm text-forest-300 font-light space-y-4 md:space-y-0">
          <p>&copy; {new Date().getFullYear()} House of Plants. All rights reserved.</p>
          <div className="flex space-x-6">
            <Link to="/privacy" className="hover:text-beige transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-beige transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
