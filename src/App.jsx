import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import PlaceholderPage from './pages/PlaceholderPage';
import ScrollToTop from './components/utils/ScrollToTop';
import Auth from './pages/Auth';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Categories from './pages/Categories';
import Blog from './pages/Blog';
import BlogDetails from './pages/BlogDetails';
import About from './pages/About';
import Profile from './pages/Profile';
import Contact from './pages/Contact';
import { ProtectedRoute } from './components/utils/ProtectedRoute';
import AdminLayout from './components/admin/AdminLayout';
import DashboardOverview from './pages/admin/DashboardOverview';
import PlantManager from './pages/admin/PlantManager';
import AdminOrders from './pages/admin/AdminOrders';
import CartDrawer from './components/layout/CartDrawer';
import FAQ from './pages/FAQ';
import TrackOrder from './pages/TrackOrder';
import NotFound from './pages/NotFound';

function LenisSetup() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}

function App() {
  return (
    <Router>
      <LenisSetup />
      <ScrollToTop />
      
      <Routes>
        {/* Admin Routes */}
        <Route path="/admin" element={
          <ProtectedRoute requireAdmin={true}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={<DashboardOverview />} />
          <Route path="plants" element={<PlantManager />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="customers" element={<PlaceholderPage title="Manage Customers" />} />
        </Route>

        {/* Public / Customer Routes */}
        <Route path="*" element={
          <div className="flex flex-col min-h-screen relative">
            <Navbar />
            <CartDrawer />
            <main className="flex-grow pt-20">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/wishlist" element={<Wishlist />} />
                
                <Route path="/categories" element={<Categories />} />
                <Route path="/blog" element={<Blog />} />
                <Route path="/blog/:slug" element={<BlogDetails />} />
                
                <Route path="/about" element={<About />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/track-order" element={<TrackOrder />} />
                <Route path='/404' element={<NotFound />} />
                
                {/* Placeholders */}
                <Route path="/category/:id" element={<PlaceholderPage title="Category Details" />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <Footer />
          </div>
        } />
      </Routes>
    </Router>
  );
}

export default App;