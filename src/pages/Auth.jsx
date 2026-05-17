import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      if (isLogin) {
        const user = await login(email, password);
        if (user.role === 'admin') {
          navigate('/admin');
        } else {
          navigate(from, { replace: true });
        }
      } else {
        // Mock signup
        const user = await login(email, password);
        navigate(from, { replace: true });
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen bg-offwhite flex">
      {/* Form Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 pt-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="mb-10">
            <h1 className="text-4xl font-heading font-bold text-forest-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-forest-600">
              {isLogin 
                ? 'Enter your details to access your account.' 
                : 'Join our community of plant lovers today.'}
            </p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-forest-800 mb-2">Full Name</label>
                <div className="relative">
                  <User size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 bg-white border border-forest-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all"
                    placeholder="John Doe"
                  />
                </div>
              </div>
            )}
            
            <div>
              <label className="block text-sm font-medium text-forest-800 mb-2">Email Address</label>
              <div className="relative">
                <Mail size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-forest-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all"
                  placeholder="admin@houseofplants.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-forest-800 mb-2">Password</label>
              <div className="relative">
                <Lock size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-400" />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white border border-forest-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-sage focus:border-transparent transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-sage hover:text-forest-900 transition-colors">Forgot password?</a>
              </div>
            )}

            <button 
              type="submit" 
              className="w-full bg-forest-900 hover:bg-forest-800 text-white py-4 rounded-2xl font-medium transition-colors text-lg shadow-float flex items-center justify-center group mt-4"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="mt-8 text-center text-forest-600">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="font-medium text-sage hover:text-forest-900 transition-colors"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </button>
          </div>

          <div className="mt-12 p-6 bg-forest-50 rounded-2xl text-sm text-forest-800 border border-forest-100">
            <strong>Demo Credentials:</strong><br/>
            Admin: <code>admin@houseofplants.com</code> / <code>admin</code><br/>
            User: Any email / any password
          </div>
        </motion.div>
      </div>

      {/* Image Section */}
      <div className="hidden lg:block w-1/2 relative bg-forest-900">
        <img 
          src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1500" 
          alt="Plants" 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-900/90 to-transparent flex flex-col justify-end p-16">
          <h2 className="text-4xl font-heading font-bold text-white mb-4">Discover Your Green Oasis</h2>
          <p className="text-white/80 text-lg max-w-md">Join thousands of plant lovers and transform your space into a sanctuary of wellness and peace.</p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
