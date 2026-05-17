import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Leaf, ShoppingCart, Users, LogOut, ArrowLeft } from 'lucide-react';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navItems = [
    { name: 'Overview', path: '/admin', icon: <LayoutDashboard size={20} />, end: true },
    { name: 'Plant Inventory', path: '/admin/plants', icon: <Leaf size={20} /> },
    { name: 'Orders', path: '/admin/orders', icon: <ShoppingCart size={20} /> },
    { name: 'Customers', path: '/admin/customers', icon: <Users size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-offwhite flex font-body">
      {/* Sidebar */}
      <aside className="w-64 bg-forest-900 text-white flex flex-col fixed inset-y-0 left-0 z-50">
        <div className="p-6 border-b border-forest-800">
          <h2 className="text-2xl font-heading font-bold text-beige mb-1">House of Plants</h2>
          <p className="text-forest-300 text-xs tracking-wider uppercase">Admin Portal</p>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.end}
              className={({ isActive }) => 
                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-colors ${
                  isActive ? 'bg-sage text-white font-medium shadow-sm' : 'text-forest-100 hover:bg-forest-800'
                }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-forest-800 space-y-2">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-forest-300 hover:text-white hover:bg-forest-800 transition-colors w-full text-left"
          >
            <ArrowLeft size={20} />
            <span>Back to Store</span>
          </button>
          <button 
            onClick={handleLogout}
            className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-forest-800 transition-colors w-full text-left"
          >
            <LogOut size={20} />
            <span>Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8 bg-white p-4 rounded-2xl border border-forest-50 shadow-sm">
          <div>
            <h1 className="text-2xl font-heading font-bold text-forest-900">Welcome back, {user?.name}</h1>
            <p className="text-forest-500 text-sm">Here's what's happening with your store today.</p>
          </div>
          <div className="w-10 h-10 bg-sage text-white rounded-full flex items-center justify-center font-bold text-lg shadow-sm">
            {user?.name?.charAt(0)}
          </div>
        </header>

        <div className="bg-white rounded-3xl p-8 border border-forest-50 shadow-sm min-h-[calc(100vh-180px)]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
