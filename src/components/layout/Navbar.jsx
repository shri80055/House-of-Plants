import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, LogOut, LayoutDashboard } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';


const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const { cartCount, wishlist } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Categories', path: '/categories' },
    { name: 'Plant Care', path: '/blog' },
    { name: 'About', path: '/about' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-soft py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between">
          <Link to="/" className="logo-font text-4xl font-heading font-bold text-forest-900 z-50 relative">
            House of Plants
          </Link>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-forest-800 hover:text-forest-500 font-medium transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-forest-500 transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-6 text-forest-800">
            <button className="hover:text-forest-500 transition-colors"><Search size={20} /></button>
            
            {user ? (
              <div className="flex items-center space-x-6 relative group cursor-pointer">
                <span className="font-medium text-sm flex items-center hover:text-forest-500">
                  <User size={20} className="mr-1" /> {user.name}
                </span>
                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-float py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="block px-4 py-2 hover:bg-forest-50 flex items-center">
                    <User size={16} className="mr-2" /> My Profile
                  </Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className="block px-4 py-2 hover:bg-forest-50 flex items-center">
                      <LayoutDashboard size={16} className="mr-2" /> Admin Dashboard
                    </Link>
                  )}
                  <button onClick={logout} className="w-full text-left px-4 py-2 hover:bg-red-50 text-red-500 flex items-center">
                    <LogOut size={16} className="mr-2" /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <Link to="/auth" className="hover:text-forest-500 transition-colors"><User size={20} /></Link>
            )}

            <Link to="/wishlist" className="hover:text-forest-500 transition-colors relative">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-400 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="hover:text-forest-500 transition-colors relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-sage text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          <button 
            className="md:hidden z-50 relative text-forest-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-offwhite z-40 pt-24 px-6 flex flex-col h-screen"
          >
            <nav className="flex flex-col space-y-6 text-2xl font-heading font-medium">
              {navLinks.map((link, index) => (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={link.name}
                >
                  <Link to={link.path} className="text-forest-900 block border-b border-forest-100 pb-4">
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto pb-12 flex justify-around border-t border-forest-100 pt-6">
              <button className="flex flex-col items-center text-forest-800"><Search size={24} /><span className="text-xs mt-1">Search</span></button>
              <Link to={user ? "/profile" : "/auth"} className="flex flex-col items-center text-forest-800"><User size={24} /><span className="text-xs mt-1">Profile</span></Link>
              <Link to="/wishlist" className="flex flex-col items-center text-forest-800"><Heart size={24} /><span className="text-xs mt-1">Wishlist</span></Link>
              <Link to="/cart" className="flex flex-col items-center text-forest-800 relative">
                <ShoppingCart size={24} />
                <span className="text-xs mt-1">Cart</span>
                {cartCount > 0 && <span className="absolute -top-1 right-2 bg-sage text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
